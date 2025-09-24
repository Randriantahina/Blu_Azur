<?php

namespace App\Controller;

use App\Entity\User;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api', name: 'api_auth_')]
class AuthController
{
    public function __construct(private EntityManagerInterface $em, private UserRepository $users) {}

    #[Route('/signup', name: 'signup', methods: ['POST'])]
    public function signup(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];

        $identifier = $data['identifier'] ?? $data['email'] ?? $data['emailPro'] ?? null;
        $password   = $data['password']   ?? null;
        $firstName  = $data['firstName']  ?? '';
        $lastName   = $data['lastName']   ?? '';

        if (!$identifier || !$password) {
            return new JsonResponse(['error' => 'identifier and password are required'], 400);
        }

        if ($this->users->findOneBy(['identifier' => $identifier])) {
            return new JsonResponse(['error' => 'identifier already exists'], 409);
        }

        $user = new User();
        $user->setIdentifier($identifier)
             ->setFirstName($firstName)
             ->setLastName($lastName)
             ->setEmailPro($data['emailPro'] ?? null)
             ->setEmailPerso($data['emailPerso'] ?? null)
             ->setPhone(isset($data['phone']) ? substr(preg_replace('/\D/', '', $data['phone']), 0, 10) : null)
             ->setFunction($data['function'] ?? null)
             ->setJob($data['job'] ?? null)
             ->setOffice($data['office'] ?? null)
             ->setCanManageUsers((bool)($data['canManageUsers'] ?? false))
             ->setCanManageTeams((bool)($data['canManageTeams'] ?? false))
             ->setPassword(password_hash($password, PASSWORD_DEFAULT));

        $this->em->persist($user);
        $this->em->flush();

        return new JsonResponse([
            'id' => $user->getId(),
            'identifier' => $user->getIdentifier(),
            'firstName' => $user->getFirstName(),
            'lastName' => $user->getLastName(),
        ], 201);
    }

    #[Route('/login', name: 'login', methods: ['POST'])]
    public function login(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $identifier = $data['identifier'] ?? $data['email'] ?? null;
        $password   = $data['password']   ?? null;

        if (!$identifier || !$password) {
            return new JsonResponse(['error' => 'identifier and password are required'], 400);
        }

        /** @var User|null $user */
        $user = $this->users->findOneBy(['identifier' => $identifier])
            ?? $this->users->findOneBy(['emailPro' => $identifier])
            ?? $this->users->findOneBy(['emailPerso' => $identifier]);

        if (!$user || !password_verify($password, $user->getPassword())) {
            return new JsonResponse(['error' => 'invalid credentials'], 401);
        }

        $user->setLastLogin(new \DateTimeImmutable());
        // Simple token mechanism (not JWT) stored on the user
        $token = bin2hex(random_bytes(24));
        $user->setApiToken($token);
        $user->setUpdatedAt(new \DateTimeImmutable());
        $this->em->flush();

        return new JsonResponse([
            'token' => $token,
            'user' => [
                'id' => $user->getId(),
                'identifier' => $user->getIdentifier(),
                'firstName' => $user->getFirstName(),
                'lastName' => $user->getLastName(),
            ]
        ]);
    }

    #[Route('/forgot-password', name: 'forgot', methods: ['POST'])]
    public function forgotPassword(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $identifier = $data['identifier'] ?? null;
        if (!$identifier) return new JsonResponse(['error' => 'identifier required'], 400);

        /** @var User|null $user */
        $user = $this->users->findOneBy(['identifier' => $identifier])
            ?? $this->users->findOneBy(['emailPro' => $identifier])
            ?? $this->users->findOneBy(['emailPerso' => $identifier]);
        if (!$user) return new JsonResponse(['status' => 'ok']); // do not reveal

        $token = bin2hex(random_bytes(24));
        $user->setResetToken($token);
        $user->setResetTokenExpiresAt((new \DateTimeImmutable('+1 hour')));
        $user->setUpdatedAt(new \DateTimeImmutable());
        $this->em->flush();

        // In production you would send email. For dev, return token.
        return new JsonResponse(['status' => 'ok', 'token' => $token]);
    }

    #[Route('/reset-password', name: 'reset', methods: ['POST'])]
    public function resetPassword(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $token = $data['token'] ?? null;
        $newPassword = $data['newPassword'] ?? null;
        if (!$token || !$newPassword) return new JsonResponse(['error' => 'token and newPassword required'], 400);

        /** @var User|null $user */
        $user = $this->users->findOneBy(['resetToken' => $token]);
        if (!$user) return new JsonResponse(['error' => 'invalid token'], 400);
        if ($user->getResetTokenExpiresAt() && $user->getResetTokenExpiresAt() < new \DateTimeImmutable())
            return new JsonResponse(['error' => 'token expired'], 400);

        $user->setPassword(password_hash($newPassword, PASSWORD_DEFAULT));
        $user->setResetToken(null);
        $user->setResetTokenExpiresAt(null);
        $user->setUpdatedAt(new \DateTimeImmutable());
        $this->em->flush();

        return new JsonResponse(['status' => 'password-updated']);
    }
}
