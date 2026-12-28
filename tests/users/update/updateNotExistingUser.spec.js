import { test } from '../../_fixtures/fixtures';
import { faker } from '@faker-js/faker';

test(`Update not existing user`, async ({ registeredUser, usersApi }) => {
  const notExistingUserToken = faker.internet.jwt();
  registeredUser['bio'] = 'Updated bio for the user.';

  const response = await usersApi.updateUser(registeredUser, {
    authorization: notExistingUserToken,
  });

  await usersApi.assertUnauthorizedResponseCode(response);
});
