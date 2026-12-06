<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

class RequestContext
{
    public function handle(Request $request, Closure $next): Response
    {
        // Generate server-side; never trust an arbitrary header as log context.
        $id = (string) Str::uuid();
        $request->attributes->set('request_id', $id);
        Log::withContext(['request_id' => $id, 'user_id' => $request->user()?->id]);
        $start = microtime(true);
        try {
            $response = $next($request);
            $response->headers->set('X-Request-ID', $id);
            $response->headers->set('X-Content-Type-Options', 'nosniff');
            $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
            $response->headers->set('Content-Security-Policy', "frame-ancestors 'self'; base-uri 'self'; object-src 'none'");
            if ($response->getStatusCode() >= 500) {
                Log::error('request.failed', ['route' => $request->route()?->getName(), 'status' => $response->getStatusCode()]);
            }
            if (microtime(true) - $start > 2) {
                Log::warning('request.slow', ['route' => $request->route()?->getName(), 'duration_ms' => (int) ((microtime(true) - $start) * 1000)]);
            }

            return $response;
        } finally {
            Log::withoutContext(['request_id', 'user_id']);
        }
    }
}
