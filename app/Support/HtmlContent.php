<?php

namespace App\Support;

use DOMDocument;
use DOMElement;
use DOMNode;
use Masterminds\HTML5;

/** Rebuild HTML from a strict allowlist using the installed HTML5 parser. */
final class HtmlContent
{
    private const TAGS = ['p', 'div', 'span', 'br', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'strong', 'b', 'em', 'i', 'u', 's', 'sub', 'sup', 'mark', 'blockquote', 'pre', 'code', 'ul', 'ol', 'li', 'a', 'img', 'video', 'source', 'table', 'caption', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td'];

    private const DROP = ['script', 'style', 'svg', 'math', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'textarea', 'select', 'template', 'link', 'meta', 'base'];

    public function clean(?string $html): string
    {
        if (! $html) {
            return '';
        }
        $parser = new HTML5(['disable_html_ns' => true]);
        $fragment = $parser->loadHTMLFragment(mb_substr($html, 0, 100000));
        $document = new DOMDocument('1.0', 'UTF-8');
        $root = $document->createElement('div');
        $document->appendChild($root);
        foreach ($fragment->childNodes as $node) {
            $this->append($node, $root, $document);
        }
        $result = '';
        foreach ($root->childNodes as $node) {
            $result .= $document->saveHTML($node);
        }

        return $result;
    }

    private function append(DOMNode $source, DOMNode $parent, DOMDocument $document): void
    {
        if ($source->nodeType === XML_TEXT_NODE) {
            $parent->appendChild($document->createTextNode($source->nodeValue));

            return;
        }
        if (! $source instanceof DOMElement) {
            return;
        }
        $tag = strtolower($source->tagName);
        if (in_array($tag, self::DROP, true)) {
            return;
        }
        if (! in_array($tag, self::TAGS, true)) {
            foreach ($source->childNodes as $child) {
                $this->append($child, $parent, $document);
            }

            return;
        }
        $element = $document->createElement($tag);
        foreach (['title', 'alt'] as $name) {
            if ($source->hasAttribute($name)) {
                $element->setAttribute($name, mb_substr($source->getAttribute($name), 0, 500));
            }
        }
        foreach (['width', 'height', 'colspan', 'rowspan'] as $name) {
            $value = $source->getAttribute($name);
            if (preg_match('/^[1-9][0-9]{0,3}%?$/D', $value)) {
                $element->setAttribute($name, $value);
            }
        }
        $style = $this->textStyle($source->getAttribute('style'));
        if ($style !== '') {
            $element->setAttribute('style', $style);
        }
        $attribute = $tag === 'a' ? 'href' : (in_array($tag, ['img', 'video', 'source'], true) ? 'src' : null);
        if ($attribute && $this->safeUrl($source->getAttribute($attribute))) {
            $element->setAttribute($attribute, $source->getAttribute($attribute));
        }
        if ($tag === 'a') {
            $element->setAttribute('rel', 'noopener noreferrer');
        }
        if ($tag === 'video') {
            $element->setAttribute('controls', '');
            $element->setAttribute('preload', 'metadata');
        }
        $parent->appendChild($element);
        foreach ($source->childNodes as $child) {
            $this->append($child, $element, $document);
        }
    }

    private function textStyle(string $style): string
    {
        $declarations = [];
        foreach (explode(';', strtolower($style)) as $declaration) {
            [$property, $value] = array_pad(array_map('trim', explode(':', $declaration, 2)), 2, '');
            if ($property === 'text-align' && in_array($value, ['left', 'center', 'right', 'justify', 'start', 'end'], true)) {
                $declarations[$property] = $value;
            }
            if (in_array($property, ['color', 'background-color'], true)
                && preg_match('/\A(?:#[a-f0-9]{3}(?:[a-f0-9]{3})?|rgb\( *[0-9]{1,3} *, *[0-9]{1,3} *, *[0-9]{1,3} *\))\z/', $value)) {
                $declarations[$property] = $value;
            }
        }

        return implode('; ', array_map(fn ($property, $value) => "$property: $value", array_keys($declarations), $declarations));
    }

    private function safeUrl(string $value): bool
    {
        $decoded = rawurldecode(html_entity_decode($value, ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        if ($decoded === '' || preg_match('/[\x00-\x20\\\\]/', $decoded) || str_starts_with($decoded, '//')) {
            return false;
        }

        return str_starts_with($decoded, '/') || str_starts_with($decoded, '#') || (parse_url($decoded, PHP_URL_SCHEME) === 'https' && (bool) parse_url($decoded, PHP_URL_HOST));
    }
}
