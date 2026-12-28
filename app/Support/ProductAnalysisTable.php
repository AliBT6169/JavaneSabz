<?php

namespace App\Support;

final class ProductAnalysisTable
{
    public const CLOSE_UP = '### بازخوانی جدول آنالیز از نمای نزدیک';

    public const DECLARED = '### مقادیر صریح روی بسته';

    private const UNREADABLE = 'ناخوانا';

    private const UNVERIFIED = 'نیازمند تأیید';

    private function __construct(private array $rows, private string $original = '') {}

    public static function fromLabel(string $label): array
    {
        [$overview, $closeUp] = array_pad(explode(self::CLOSE_UP, $label, 2), 2, '');
        [$overview, $declarations] = array_pad(explode(self::DECLARED, $overview, 2), 2, '');
        $overviewTable = self::fromMarkdown($overview);
        $closeUpTable = self::fromMarkdown($closeUp);
        $explicitTable = self::fromMarkdown($declarations);
        $table = $overviewTable ?? $closeUpTable ?? $explicitTable;
        if ($table === null) {
            return [null, $label];
        }

        if ($overviewTable !== null && $closeUpTable !== null) {
            $table = $overviewTable->compareLabel($closeUpTable);
        }
        if ($explicitTable !== null && $table !== $explicitTable) {
            $table = $table->withLabelDeclarations($explicitTable);
        }

        $markdown = $table->markdown();
        $source = $overviewTable === null
            ? trim($overview)."\n\n".$markdown
            : str_replace($overviewTable->original, $markdown, $overview);
        if ($closeUp !== '' && $closeUpTable === null) {
            $source = rtrim($source)."\n\n".self::CLOSE_UP."\n".trim($closeUp);
        }

        return [$table, trim($source)];
    }

    public static function fromMarkdown(string $markdown): ?self
    {
        foreach (self::tableBlocks($markdown) as $block) {
            $rows = array_map(
                fn (string $line) => array_map('trim', explode('|', trim(trim($line), '|'))),
                preg_split('/\R/u', $block) ?: [],
            );
            $headers = array_map(self::basis(...), $rows[0]);
            $weight = array_search('w/w', $headers, true);
            $volume = array_search('w/v', $headers, true);
            if ($weight === false || $volume === false || $weight === 0 || $volume === 0) {
                continue;
            }

            $values = $overview = $closeUp = [];
            foreach (array_slice($rows, 2) as $row) {
                $name = trim(str_replace('*', '', strip_tags($row[0])));
                preg_match('/\s*\((نمای کلی برچسب|بازخوانی نزدیک)\)\s*$/u', $name, $origin);
                $name = isset($origin[0]) ? trim(substr($name, 0, -strlen($origin[0]))) : $name;
                $key = self::rowKey($name);
                if ($key === '') {
                    continue;
                }
                $value = [
                    'name' => $name,
                    'w/w' => self::cell($row[$weight] ?? ''),
                    'w/v' => self::cell($row[$volume] ?? ''),
                ];
                match ($origin[1] ?? null) {
                    'نمای کلی برچسب' => self::addRow($overview, $key, $value),
                    'بازخوانی نزدیک' => self::addRow($closeUp, $key, $value),
                    default => self::addRow($values, $key, $value),
                };
            }

            if ($overview !== [] && $closeUp !== []) {
                $label = new self($overview + $values);
                $focused = new self($closeUp + $values);

                return new self($label->compareLabel($focused)->rows, $block);
            }
            if (($values + $overview + $closeUp) !== []) {
                return new self($values + $overview + $closeUp, $block);
            }
        }

        return null;
    }

    private static function tableBlocks(string $markdown): array
    {
        preg_match_all('/^\h*\|[^\r\n]+\|\h*(?:\R\h*\|[^\r\n]+\|\h*)+/m', $markdown, $matches);

        return $matches[0];
    }

    public static function withoutAnalysisTables(string $markdown): string
    {
        $tables = array_filter(self::tableBlocks($markdown), fn (string $block) => self::fromMarkdown($block) !== null
            || self::singlePercentageTable($block) !== null);

        return trim(str_replace($tables, '', $markdown));
    }

    public static function singlePercentageTable(string $markdown): ?string
    {
        foreach (self::tableBlocks($markdown) as $block) {
            $lines = preg_split('/\R/u', $block) ?: [];
            $headers = array_map('trim', explode('|', trim(trim($lines[0]), '|')));
            if (count($headers) !== 2
                || ! in_array(self::normalize($headers[0]), ['عنصر', 'ترکیب', 'ماده', 'جزء', 'مادهٔمغذی', 'ingredient', 'nutrient'], true)
                || ! in_array(self::normalize($headers[1]), ['درصد', '%', 'درصدتضمینشده', 'درصدضمانتشده', 'percent', 'percentage'], true)) {
                continue;
            }

            $readable = array_filter(array_slice($lines, 2), static function (string $line): bool {
                $cells = array_map('trim', explode('|', trim(trim($line), '|')));

                return count($cells) === 2 && $cells[0] !== '' && self::number($cells[1]) !== null;
            });
            if ($readable !== []) {
                return implode("\n", [$lines[0], '| --- | --- |', ...$readable]);
            }
        }

        return null;
    }

    private static function addRow(array &$rows, string $key, array $value): void
    {
        if (isset($rows[$key])) {
            $rows[$key]['w/w'] = $rows[$key]['w/v'] = self::UNVERIFIED;
        } else {
            $rows[$key] = $value;
        }
    }

    private function compareLabel(self $other): self
    {
        $merged = $this->rows;
        $unmatchedNames = array_diff_key($other->rows, $this->rows);
        foreach ($merged as $key => $row) {
            if (! isset($other->rows[$key]) && $unmatchedNames !== []) {
                $merged[$key]['w/w'] = $merged[$key]['w/v'] = self::UNVERIFIED;

                continue;
            }
            foreach (['w/w', 'w/v'] as $basis) {
                $candidate = $other->rows[$key][$basis] ?? self::UNREADABLE;
                $first = self::number($row[$basis]);
                $second = self::number($candidate);
                if ($candidate === self::UNVERIFIED || $row[$basis] === self::UNVERIFIED || ($first !== null && $second !== null && $first !== $second)) {
                    $merged[$key][$basis] = self::UNVERIFIED;
                } elseif ($first === null && $second !== null) {
                    $merged[$key][$basis] = $candidate;
                }
            }
        }

        return new self($merged);
    }

    public function pendingCells(): array
    {
        $pending = [];
        foreach ($this->rows as $row) {
            foreach (['w/w', 'w/v'] as $basis) {
                if (self::number($row[$basis]) === null) {
                    $pending[] = ['ingredient' => $row['name'], 'basis' => $basis];
                }
            }
        }

        return $pending;
    }

    public function withCitedValues(array $values, ?array $confirmed = null): array
    {
        $candidates = [];
        $confirmations = [];
        foreach ($confirmed ?? [] as $entry) {
            $number = self::number($entry['value']);
            if ($number !== null) {
                $key = self::rowKey($entry['ingredient']);
                $confirmations[$key][$entry['basis']][$number] = [
                    ...($confirmations[$key][$entry['basis']][$number] ?? []),
                    ...array_map(self::pageKey(...), array_column($entry['sources'], 'url')),
                ];
            }
        }
        foreach ($values as $entry) {
            $key = self::rowKey($entry['ingredient']);
            $basis = $entry['basis'];
            $existing = $this->rows[$key][$basis] ?? null;
            $number = self::number($entry['value']);
            if ($existing === null || self::number($existing) !== null || $number === null) {
                continue;
            }
            $sources = $entry['sources'];
            if ($confirmed !== null) {
                $approvedUrls = $confirmations[$key][$basis][$number] ?? [];
                $sources = array_filter($sources, fn (array $source) => in_array(self::pageKey($source['url']), $approvedUrls, true));
                if ($sources === []) {
                    continue;
                }
            }
            $candidates[$key][$basis][$number] ??= ['value' => $entry['value'], 'sources' => []];
            $candidates[$key][$basis][$number]['sources'] = [
                ...$candidates[$key][$basis][$number]['sources'], ...$sources,
            ];
        }

        $verified = $this->rows;
        $sources = [];
        foreach ($candidates as $key => $columns) {
            foreach ($columns as $basis => $entries) {
                if (count($entries) !== 1) {
                    continue;
                }
                $entry = reset($entries);
                $value = trim($entry['value']);
                $verified[$key][$basis] = str_ends_with($value, '%') || str_ends_with($value, '٪') ? $value : $value.'٪';
                $sources = [...$sources, ...$entry['sources']];
            }
        }

        return [new self($verified), array_values(array_column($sources, null, 'url'))];
    }

    private function withLabelDeclarations(self $declarations): self
    {
        $rows = $this->rows;
        foreach (array_intersect_key($declarations->rows, $rows) as $key => $declaration) {
            foreach (['w/w', 'w/v'] as $basis) {
                $number = self::number($declaration[$basis]);
                if ($number === null) {
                    continue;
                }
                $current = self::number($rows[$key][$basis]);
                if ($current === null) {
                    $rows[$key][$basis] = $declaration[$basis];
                } elseif ($current !== $number) {
                    $rows[$key][$basis] = self::UNVERIFIED;
                }
            }
        }

        return new self($rows);
    }

    private static function pageKey(string $url): string
    {
        $parts = parse_url($url);

        return strtolower($parts['scheme'].'://'.$parts['host'])
            .(isset($parts['port']) ? ':'.$parts['port'] : '')
            .rtrim($parts['path'] ?? '', '/')
            .(isset($parts['query']) ? '?'.$parts['query'] : '');
    }

    public function markdown(): string
    {
        $lines = ['| عنصر | %w/w | %w/v |', '| --- | --- | --- |'];
        foreach ($this->rows as $row) {
            $lines[] = "| {$row['name']} | {$row['w/w']} | {$row['w/v']} |";
        }

        return implode("\n", $lines);
    }

    private static function basis(string $header): ?string
    {
        $header = self::normalize($header);

        return match (true) {
            str_contains($header, 'w/v'), str_contains($header, 'وزنی/حجمی'), str_contains($header, 'وزنیحجمی'), str_contains($header, 'وزنی-حجمی') => 'w/v',
            str_contains($header, 'w/w'), in_array($header, ['درصدوزنی', 'وزنی', 'وزنی/وزنی'], true) => 'w/w',
            default => null,
        };
    }

    private static function rowKey(string $name): string
    {
        $name = preg_replace('/\([A-Za-z][A-Za-z₀-₉0-9]*\)\s*$/u', '', $name) ?? $name;

        return self::normalize($name);
    }

    private static function cell(string $value): string
    {
        if (self::number($value) !== null) {
            return trim($value);
        }

        return preg_match('/نیازمند\h*ت[أا]یید|اختلاف|ناسازگار/iu', $value) ? self::UNVERIFIED : self::UNREADABLE;
    }

    private static function number(string $value): ?string
    {
        $value = str_replace(['/', '٫', '%'], ['.', '.', ''], self::normalize($value));
        if (! preg_match('/^\d+(?:\.\d+)?$/D', $value)) {
            return null;
        }

        return str_contains($value, '.') ? rtrim(rtrim($value, '0'), '.') : $value;
    }

    private static function normalize(string $value): string
    {
        $digits = array_combine(mb_str_split('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩'), str_split('01234567890123456789'));
        $value = strtr($value, $digits + ['ي' => 'ی', 'ك' => 'ک', '٪' => '%', '‌' => '', '–' => '']);

        return strtolower(preg_replace('/\s|[*_]/u', '', $value) ?? '');
    }
}
