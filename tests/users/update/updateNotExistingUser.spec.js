import { test } from '../../_fixtures/fixtures';
import { INVALID_AUTH_TOKEN } from '../../../src/constants/authErrorMessages';
import { UNAUTHORIZED_CODE } from '../../../src/constants/responceCodes';

test('Update not existing user', async ({ usersApi, registeredUser }) => {
  const response = await usersApi.updateUser({
    email: registeredUser.email,
    username: registeredUser.username,
    bio: 'Updated bio for non-existing user',
    token: INVALID_AUTH_TOKEN,
  });

  await usersApi.assertResponseCode(response, UNAUTHORIZED_CODE);
});