import { DeleteAccountUseCase, ExportPersonalDataUseCase } from "@verbysia/application";

import type { AuthDependencies } from "./auth-dependencies.js";
import type { PrivacyDependencies } from "./privacy-dependencies.js";
import type { CommerceUseCases } from "./verbysia-dependencies.js";

export interface PrivacyUseCases {
  exportPersonalData: ExportPersonalDataUseCase;
  deleteAccount: DeleteAccountUseCase;
}

/**
 * Composition-root wiring only. Deletion reuses Identity's user repository and password hasher
 * (M3) to re-check the password — there is no second authentication path — and commerce's own
 * cancellation, so an erased account is never charged again.
 */
export function createPrivacyUseCases(
  deps: PrivacyDependencies,
  authDeps: AuthDependencies,
  commerce: Pick<CommerceUseCases, "cancelSubscriptions">,
): PrivacyUseCases {
  return {
    exportPersonalData: new ExportPersonalDataUseCase(deps.readModel, authDeps.clock),
    deleteAccount: new DeleteAccountUseCase(
      authDeps.userRepository,
      authDeps.passwordHasher,
      deps.erasureStore,
      commerce.cancelSubscriptions,
    ),
  };
}
