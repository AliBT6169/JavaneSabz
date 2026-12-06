<?php

namespace Tests\Unit;

use App\Support\HtmlContent;
use PHPUnit\Framework\TestCase;

class HtmlContentTest extends TestCase
{
    public function test_rebuilds_html_and_removes_active_content_and_css(): void
    {
        $clean = (new HtmlContent)->clean('<p style="position:fixed" onclick="alert(1)">سلام <strong>دنیا</strong></p><script>alert(1)</script><svg onload="alert(1)"></svg><iframe src="https://evil.test"></iframe><img src="/images/course/a.jpg" onerror="alert(1)">');
        $this->assertStringContainsString('سلام', $clean);
        $this->assertStringContainsString('<strong>دنیا</strong>', $clean);
        foreach (['script', 'svg', 'iframe', 'onclick', 'onerror', 'position:', 'alert'] as $bad) {
            $this->assertStringNotContainsString($bad, $clean);
        }
        $this->assertStringContainsString('/images/course/a.jpg', $clean);
    }

    public function test_rejects_encoded_protocols_and_preserves_safe_video_and_table(): void
    {
        $sanitizer = new HtmlContent;
        $clean = $sanitizer->clean('<a href="javascript:alert(1)">a</a><a href="java&#x09;script:alert(1)">b</a><img src="data:image/svg+xml,test"><video src="/videos/course/a.mp4"></video><table><tr><td colspan="2">x</td></tr></table>');
        $this->assertStringNotContainsString('javascript', $clean);
        $this->assertStringNotContainsString('data:', $clean);
        $this->assertStringContainsString('controls', $clean);
        $this->assertStringContainsString('colspan="2"', $clean);
        $this->assertSame($clean, $sanitizer->clean($clean));
    }
}
