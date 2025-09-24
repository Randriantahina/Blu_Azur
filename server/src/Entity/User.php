<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: \App\Repository\UserRepository::class)]
#[ORM\Table(name: 'users')]
class User
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: 'integer')]
    private ?int $id = null;

    // Identifiant de connexion par défaut (souvent l'email)
    #[ORM\Column(type: 'string', length: 180, unique: true)]
    private string $identifier;

    #[ORM\Column(type: 'string', length: 100)]
    private string $lastName;

    #[ORM\Column(type: 'string', length: 100)]
    private string $firstName;

    #[ORM\Column(type: 'string', length: 180, nullable: true, unique: true)]
    private ?string $emailPro = null;

    #[ORM\Column(type: 'string', length: 180, nullable: true, unique: true)]
    private ?string $emailPerso = null;

    #[ORM\Column(type: 'string', length: 255)]
    private string $password;

    // Téléphone FR 10 chiffres (sans validation stricte ici)
    #[ORM\Column(type: 'string', length: 10, nullable: true)]
    private ?string $phone = null;

    // Fonction (Amb SMUR, Inf SMUR, ...)
    #[ORM\Column(type: 'string', length: 50, nullable: true)]
    private ?string $function = null;

    // Métier (ADE, IDE, IADE, ...)
    #[ORM\Column(type: 'string', length: 50, nullable: true)]
    private ?string $job = null;

    // Bureau (Paramed SMUR, Med SMUR, ...)
    #[ORM\Column(type: 'string', length: 50, nullable: true)]
    private ?string $office = null;

    #[ORM\Column(type: 'datetime', nullable: true)]
    private ?\DateTimeInterface $lastLogin = null;

    #[ORM\Column(type: 'boolean')]
    private bool $canManageUsers = false;

    #[ORM\Column(type: 'boolean')]
    private bool $canManageTeams = false;

    // Jeton API simple (optionnel) pour sessions légères
    #[ORM\Column(type: 'string', length: 64, nullable: true, unique: true)]
    private ?string $apiToken = null;

    #[ORM\Column(type: 'string', length: 64, nullable: true, unique: true)]
    private ?string $resetToken = null;

    #[ORM\Column(type: 'datetime', nullable: true)]
    private ?\DateTimeInterface $resetTokenExpiresAt = null;

    #[ORM\Column(type: 'datetime')]
    private \DateTimeInterface $createdAt;

    #[ORM\Column(type: 'datetime')]
    private \DateTimeInterface $updatedAt;

    public function __construct()
    {
        $now = new \DateTimeImmutable();
        $this->createdAt = $now;
        $this->updatedAt = $now;
    }

    public function getId(): ?int { return $this->id; }

    public function getIdentifier(): string { return $this->identifier; }
    public function setIdentifier(string $identifier): self { $this->identifier = $identifier; return $this; }

    public function getLastName(): string { return $this->lastName; }
    public function setLastName(string $lastName): self { $this->lastName = $lastName; return $this; }

    public function getFirstName(): string { return $this->firstName; }
    public function setFirstName(string $firstName): self { $this->firstName = $firstName; return $this; }

    public function getEmailPro(): ?string { return $this->emailPro; }
    public function setEmailPro(?string $emailPro): self { $this->emailPro = $emailPro; return $this; }

    public function getEmailPerso(): ?string { return $this->emailPerso; }
    public function setEmailPerso(?string $emailPerso): self { $this->emailPerso = $emailPerso; return $this; }

    public function getPassword(): string { return $this->password; }
    public function setPassword(string $password): self { $this->password = $password; return $this; }

    public function getPhone(): ?string { return $this->phone; }
    public function setPhone(?string $phone): self { $this->phone = $phone; return $this; }

    public function getFunction(): ?string { return $this->function; }
    public function setFunction(?string $function): self { $this->function = $function; return $this; }

    public function getJob(): ?string { return $this->job; }
    public function setJob(?string $job): self { $this->job = $job; return $this; }

    public function getOffice(): ?string { return $this->office; }
    public function setOffice(?string $office): self { $this->office = $office; return $this; }

    public function getLastLogin(): ?\DateTimeInterface { return $this->lastLogin; }
    public function setLastLogin(?\DateTimeInterface $dt): self { $this->lastLogin = $dt; return $this; }

    public function canManageUsers(): bool { return $this->canManageUsers; }
    public function setCanManageUsers(bool $v): self { $this->canManageUsers = $v; return $this; }

    public function canManageTeams(): bool { return $this->canManageTeams; }
    public function setCanManageTeams(bool $v): self { $this->canManageTeams = $v; return $this; }

    public function getApiToken(): ?string { return $this->apiToken; }
    public function setApiToken(?string $token): self { $this->apiToken = $token; return $this; }

    public function getResetToken(): ?string { return $this->resetToken; }
    public function setResetToken(?string $token): self { $this->resetToken = $token; return $this; }

    public function getResetTokenExpiresAt(): ?\DateTimeInterface { return $this->resetTokenExpiresAt; }
    public function setResetTokenExpiresAt(?\DateTimeInterface $dt): self { $this->resetTokenExpiresAt = $dt; return $this; }

    public function getCreatedAt(): \DateTimeInterface { return $this->createdAt; }
    public function setCreatedAt(\DateTimeInterface $dt): self { $this->createdAt = $dt; return $this; }

    public function getUpdatedAt(): \DateTimeInterface { return $this->updatedAt; }
    public function setUpdatedAt(\DateTimeInterface $dt): self { $this->updatedAt = $dt; return $this; }
}
