<?php

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

class EmailConfigurationTest extends TestCase
{
    public function test_signup_mailer_is_configured_for_real_delivery(): void
    {
        $envPath = dirname(__DIR__, 2) . '/.env';

        $this->assertFileExists($envPath);

        $envContents = file_get_contents($envPath);

        $this->assertNotFalse($envContents);
        $this->assertMatchesRegularExpression('/^MAIL_MAILER=smtp/m', $envContents);
        $this->assertMatchesRegularExpression('/^MAIL_HOST=smtp\.gmail\.com/m', $envContents);
        $this->assertMatchesRegularExpression('/^MAIL_PORT=587/m', $envContents);
    }
}
