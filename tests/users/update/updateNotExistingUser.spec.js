import { test } from '../../_fixtures/fixtures';
import { UNAUTHORIZED_CODE } from '../../../src/constants/responceCodes'

test('Update not existing user', async ({ usersApi, registeredUser }) => {
  const response = await usersApi.updateUser(
      {
        username: 'updatedUsername',
      },
      {
        authorization: '',
      },
    );

    await usersApi.assertResponseCode(response, UNAUTHORIZED_CODE);
});
