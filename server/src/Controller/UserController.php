<?php

namespace App\Controller;

use App\Repository\UserRepository;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/users', name: 'api_users_')]
class UserController
{
    public function __construct(private UserRepository $users, private EntityManagerInterface $em) {}

    // GET /api/users?q=term -> liste ou recherche
    #[Route('', name: 'list', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $term = $request->query->get('q');
        $results = $this->users->search($term);
        $payload = array_map(function ($u) {
            return [
                'id' => $u->getId(),
                'identifier' => $u->getIdentifier(),
                'firstName' => $u->getFirstName(),
                'lastName' => $u->getLastName(),
                'emailPro' => $u->getEmailPro(),
                'emailPerso' => $u->getEmailPerso(),
                'phone' => $u->getPhone(),
                'function' => $u->getFunction(),
                'job' => $u->getJob(),
                'office' => $u->getOffice(),
                'lastLogin' => $u->getLastLogin()?->format(DATE_ATOM),
                'canManageUsers' => $u->canManageUsers(),
                'canManageTeams' => $u->canManageTeams(),
            ];
        }, $results);

        return new JsonResponse($payload);
    }

    // GET /api/users/{id} -> détails d'un utilisateur
    #[Route('/{id}', name: 'detail', requirements: ['id' => '\\d+'], methods: ['GET'])]
    public function detail(int $id): JsonResponse
    {
        $u = $this->users->find($id);
        if (!$u) {
            return new JsonResponse(['error' => 'user not found'], 404);
        }

        return new JsonResponse($this->serializeUser($u));
    }

    // Update user data
    #[Route('/{id}', name: 'update', requirements: ['id' => '\\d+'], methods: ['PUT','PATCH'])]
    public function update(int $id, Request $request): JsonResponse
    {
        /** @var User|null $u */
        $u = $this->users->find($id);
        if (!$u) return new JsonResponse(['error' => 'user not found'], 404);

        $data = json_decode($request->getContent(), true) ?? [];

        // Apply only provided fields
        if (isset($data['identifier'])) $u->setIdentifier($data['identifier']);
        if (array_key_exists('firstName', $data)) $u->setFirstName((string)$data['firstName']);
        if (array_key_exists('lastName', $data)) $u->setLastName((string)$data['lastName']);
        if (array_key_exists('emailPro', $data)) $u->setEmailPro($data['emailPro'] ?: null);
        if (array_key_exists('emailPerso', $data)) $u->setEmailPerso($data['emailPerso'] ?: null);
        if (array_key_exists('phone', $data)) $u->setPhone($data['phone'] ? substr(preg_replace('/\D/','',$data['phone']),0,10) : null);
        if (array_key_exists('function', $data)) $u->setFunction($data['function'] ?: null);
        if (array_key_exists('job', $data)) $u->setJob($data['job'] ?: null);
        if (array_key_exists('office', $data)) $u->setOffice($data['office'] ?: null);
        if (array_key_exists('canManageUsers', $data)) $u->setCanManageUsers((bool)$data['canManageUsers']);
        if (array_key_exists('canManageTeams', $data)) $u->setCanManageTeams((bool)$data['canManageTeams']);
        if (!empty($data['password'])) $u->setPassword(password_hash((string)$data['password'], PASSWORD_DEFAULT));

        $u->setUpdatedAt(new \DateTimeImmutable());
        $this->em->flush();

        return new JsonResponse($this->serializeUser($u));
    }

    private function serializeUser(User $u): array
    {
        return [
            'id' => $u->getId(),
            'identifier' => $u->getIdentifier(),
            'firstName' => $u->getFirstName(),
            'lastName' => $u->getLastName(),
            'emailPro' => $u->getEmailPro(),
            'emailPerso' => $u->getEmailPerso(),
            'phone' => $u->getPhone(),
            'function' => $u->getFunction(),
            'job' => $u->getJob(),
            'office' => $u->getOffice(),
            'lastLogin' => $u->getLastLogin()?->format(DATE_ATOM),
            'canManageUsers' => $u->canManageUsers(),
            'canManageTeams' => $u->canManageTeams(),
        ];
    }
}
