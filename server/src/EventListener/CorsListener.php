<?php

namespace App\EventListener;

use Symfony\Component\EventDispatcher\EventSubscriberInterface;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Event\RequestEvent;
use Symfony\Component\HttpKernel\Event\ResponseEvent;
use Symfony\Component\HttpKernel\KernelEvents;

class CorsListener implements EventSubscriberInterface
{
    /**
     * Handles preflight requests for CORS (OPTIONS method).
     */
    public function onKernelRequest(RequestEvent $event): void
    {
        $request = $event->getRequest();

        // Only handle API routes to avoid interfering with HTML responses
        if (strpos($request->getPathInfo(), '/api/') !== 0) {
            return;
        }

        if ($request->getMethod() === 'OPTIONS') {
            $response = new Response();
            $this->applyCorsHeaders($request->headers->get('Origin'), $response);
            $response->setStatusCode(Response::HTTP_NO_CONTENT);
            $event->setResponse($response);
        }
    }

    /**
     * Adds CORS headers to API responses.
     */
    public function onKernelResponse(ResponseEvent $event): void
    {
        $request = $event->getRequest();
        if (strpos($request->getPathInfo(), '/api/') !== 0) {
            return;
        }

        $response = $event->getResponse();
        $this->applyCorsHeaders($request->headers->get('Origin'), $response);
    }

    private function applyCorsHeaders(?string $origin, Response $response): void
    {
        // In dev, allow all origins. You can restrict to your app origin instead.
        $allowOrigin = $origin ?: '*';

        $response->headers->set('Access-Control-Allow-Origin', $allowOrigin);
        $response->headers->set('Vary', 'Origin'); // Correct caching with varying origins
        $response->headers->set('Access-Control-Allow-Credentials', 'true');
        $response->headers->set('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
        $response->headers->set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        $response->headers->set('Access-Control-Max-Age', '3600');
    }

    public static function getSubscribedEvents(): array
    {
        return [
            KernelEvents::REQUEST => ['onKernelRequest', 100],
            KernelEvents::RESPONSE => ['onKernelResponse', -100],
        ];
    }
}

