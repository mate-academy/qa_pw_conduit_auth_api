import { test } from '../../_fixtures/fixtures';

test(`Login user for registered user`, async ({ registeredUser, usersApi }) => {
  const email = await registeredUser.email;
  const username = await registeredUser.username;
  const password = await registeredUser.password;
  const response = await usersApi.loginUser(email, password);

  await usersApi.assertSuccessResponseCode(response);

  await usersApi.assertUsernameHasCorrectValue(response, username);
  await usersApi.assertEmailHasCorrectValue(response, email);
  await usersApi.assertResponseBodyContainsToken(response);
});
