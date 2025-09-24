<?php

namespace App\Repository;

use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<User>
 */
class UserRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, User::class);
    }

    /**
     * Basic search by name or email-like identifier
     * @return User[]
     */
    public function search(?string $term): array
    {
        $qb = $this->createQueryBuilder('u')
            ->orderBy('u.lastName', 'ASC')
            ->addOrderBy('u.firstName', 'ASC');
        if ($term !== null && $term !== '') {
            $qb->andWhere('LOWER(u.lastName) LIKE :q OR LOWER(u.firstName) LIKE :q OR LOWER(u.identifier) LIKE :q OR LOWER(u.emailPro) LIKE :q OR LOWER(u.emailPerso) LIKE :q')
               ->setParameter('q', '%' . strtolower($term) . '%');
        }
        return $qb->getQuery()->getResult();
    }
}
