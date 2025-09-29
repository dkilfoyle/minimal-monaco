import type { ValidationAcceptor, ValidationChecks } from "langium";
import type { MylangAstType, Person } from "./generated/ast.js";
import type { MylangServices } from "./mylang-module.js";

/**
 * Register custom validation checks.
 */
export function registerValidationChecks(services: MylangServices) {
  const registry = services.validation.ValidationRegistry;
  const validator = services.validation.MylangValidator;
  const checks: ValidationChecks<MylangAstType> = {
    Person: validator.checkPersonStartsWithCapital,
  };
  registry.register(checks, validator);
}

/**
 * Implementation of custom validations.
 */
export class MylangValidator {
  checkPersonStartsWithCapital(person: Person, accept: ValidationAcceptor): void {
    if (person.name) {
      const firstChar = person.name.substring(0, 1);
      if (firstChar.toUpperCase() !== firstChar) {
        accept("warning", "Person name should start with a capital.", { node: person, property: "name" });
      }
    }
  }
}
