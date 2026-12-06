<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;

abstract class TestCase extends BaseTestCase
{
    public function createApplication()
    {
        $app = parent::createApplication();
        $driver = $app['config']->get('database.default');
        $database = $app['config']->get('database.connections.'.$driver.'.database');
        if (! (($driver === 'sqlite' && $database === ':memory:') || ($driver === 'mysql' && $database === 'javanesabz_test'))) {
            throw new \RuntimeException('Refusing to run tests against a non-isolated database.');
        }

        return $app;
    }

    protected function setUp(): void
    {
        parent::setUp();
        \Illuminate\Support\Facades\Http::preventStrayRequests();
        $this->withoutVite();
    }
}
