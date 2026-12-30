import { test } from '../../_fixtures/fixtures';

test(`Update user with empty auth token`, async ({
  registeredUser,
  usersApi,
}) => {
  const response = await usersApi.updateUser(registeredUser, {
    authorization: '',
  });

  await usersApi.assertUnauthorizedResponseCode(response);
});
