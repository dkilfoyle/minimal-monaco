import type { ValidationAcceptor, ValidationChecks } from "langium";
import type { YourlangAstType, Person } from "./generated/ast.js";
import type { YourlangServices } from "./yourlang-module.js";

/**
 * Register custom validation checks.
 */
export function registerValidationChecks(services: YourlangServices) {
  const registry = services.validation.ValidationRegistry;
  const validator = services.validation.YourlangValidator;
  const checks: ValidationChecks<YourlangAstType> = {
    Person: validator.checkPersonStartsWithCapital,
  };
  registry.register(checks, validator);
}

/**
 * Implementation of custom validations.
 */
export class YourlangValidator {
  checkPersonStartsWithCapital(person: Person, accept: ValidationAcceptor): void {
    if (person.name) {
      const firstChar = person.name.substring(0, 1);
      if (firstChar.toUpperCase() !== firstChar) {
        accept("warning", "Person name should start with a capital.", { node: person, property: "name" });
      }
    }
  }
}
