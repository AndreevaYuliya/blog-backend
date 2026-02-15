import type { MigrationInterface, QueryRunner } from "typeorm";

export class DelColumn1771186663910 implements MigrationInterface {
  name = "DelColumn1771186663910";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE IF EXISTS "user" RENAME TO "users"`);
    await queryRunner.query(
      `ALTER TABLE "users" DROP COLUMN IF EXISTS "password"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "password" text NOT NULL DEFAULT ''`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ALTER COLUMN "password" DROP DEFAULT`,
    );
    await queryRunner.query(`ALTER TABLE IF EXISTS "users" RENAME TO "user"`);
  }
}
