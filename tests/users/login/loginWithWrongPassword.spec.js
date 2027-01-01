import { INVALID_PASSWORD, INVALID_EMAIL_OR_PASSWORD_MESSAGE } from '../../../src/constants/authErrorMessages';
import { test } from '../../_fixtures/fixtures';

test('Login with wrong password', async ({ usersApi, registeredUser }) => {
  const response = await usersApi.loginUser({
        email: registeredUser.email,
        password: INVALID_PASSWORD,
        });
  
  await usersApi.assertUnprocessableEntityResponseCode(response);
  await usersApi.assertErrorMessageInResponseBody(response, 
    INVALID_EMAIL_OR_PASSWORD_MESSAGE, 'email or password');
});
