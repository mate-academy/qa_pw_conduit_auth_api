import { test } from '../../_fixtures/fixtures';
import { INVALID_EMAIL_OR_PASSWORD_MESSAGE } from '../../../src/constants/authErrorMessages';

test(`Login user with with wrong password`, async ({
  registeredUser,
  usersApi,
}) => {
  const email = await registeredUser.email;
  const password = 'fakepassword';
  const response = await usersApi.loginUser(email, password);

  await usersApi.assertUnprocessableEntityResponseCode(response);
  await usersApi.assertErrorMessageInResponseBody(
    response,
    INVALID_EMAIL_OR_PASSWORD_MESSAGE,
    'email or password',
  );
});
