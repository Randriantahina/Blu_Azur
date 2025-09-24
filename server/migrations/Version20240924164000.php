<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20240924164000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create users table and seed sqlite autoincrement start at 1001';
    }

    public function up(Schema $schema): void
    {
        // Create users table
        $this->addSql('CREATE TABLE users (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
            identifier VARCHAR(180) NOT NULL UNIQUE,
            last_name VARCHAR(100) NOT NULL,
            first_name VARCHAR(100) NOT NULL,
            email_pro VARCHAR(180) DEFAULT NULL UNIQUE,
            email_perso VARCHAR(180) DEFAULT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            phone VARCHAR(10) DEFAULT NULL,
            "function" VARCHAR(50) DEFAULT NULL,
            job VARCHAR(50) DEFAULT NULL,
            office VARCHAR(50) DEFAULT NULL,
            last_login DATETIME DEFAULT NULL,
            can_manage_users BOOLEAN NOT NULL,
            can_manage_teams BOOLEAN NOT NULL,
            api_token VARCHAR(64) DEFAULT NULL UNIQUE,
            created_at DATETIME NOT NULL,
            updated_at DATETIME NOT NULL
        )');

        // For SQLite only: set initial autoincrement to 1001 by setting seq=1000
        $this->addSql("INSERT INTO sqlite_sequence(name, seq) VALUES ('users', 1000)");
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE users');
    }
}

