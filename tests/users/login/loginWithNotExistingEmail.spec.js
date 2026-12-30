import { test } from '../../_fixtures/fixtures';
import { INVALID_EMAIL_OR_PASSWORD_MESSAGE } from '../../../src/constants/authErrorMessages';

test(`Login user with not existing email`, async ({ usersApi }) => {
  const email = 'fakeemail@fakeemail.com';
  const password = 'fakepassword';
  const response = await usersApi.loginUser(email, password);

  await usersApi.assertUnprocessableEntityResponseCode(response);
  await usersApi.assertErrorMessageInResponseBody(
    response,
    INVALID_EMAIL_OR_PASSWORD_MESSAGE,
    'email or password',
  );
});
