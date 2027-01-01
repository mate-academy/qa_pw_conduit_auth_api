import { test } from '../../_fixtures/fixtures';
import { INVALID_AUTH_TOKEN, NON_EXISTING_EMAIL, NON_EXISTING_USERNAME } from '../../../src/constants/authErrorMessages';
import { UNAUTHORIZED_CODE } from '../../../src/constants/responceCodes';



test('Update not existing user', async ({ usersApi }) => {
  const response = await usersApi.updateUser({
    email: NON_EXISTING_EMAIL,
    username: NON_EXISTING_USERNAME,
    bio: 'Updated bio for non-existing user',
    token: INVALID_AUTH_TOKEN,
  });

  await usersApi.assertResponseCode(response, UNAUTHORIZED_CODE);
});