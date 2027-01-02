import { NON_EXISTING_PROFILE } from '../../../src/constants/authErrorMessages';
import { NOT_FOUND_CODE } from '../../../src/constants/responceCodes';
import { test } from '../../_fixtures/fixtures';

test('Read profile of not existing user', async ({ profilesApi }) => {
  const response = await profilesApi.getProfile(NON_EXISTING_PROFILE);
  await profilesApi.assertResponseCode(response, NOT_FOUND_CODE);
});
