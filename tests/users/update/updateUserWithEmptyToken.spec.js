import { test } from '../../_fixtures/fixtures';
import { UNAUTHORIZED_CODE } from '../../../src/constants/responceCodes';

test('Update user with empty auth token',
   async ({ usersApi, registeredUser }) => {
    const response = await usersApi.updateUser(registeredUser, {
    authorization: '',
    });

    await usersApi.assertResponseCode(response, UNAUTHORIZED_CODE);
});
