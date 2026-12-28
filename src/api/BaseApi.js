import { expect } from '@playwright/test';
import { testStep } from '../common/helpers/pw';
import {
  SUCCESS_CODE,
  UNPROCESSABLE_ENTITY_CODE,
  NOT_FOUND_CODE,
  UNAUTHORIZED_RESPONSE_CODE,
} from '../constants/responceCodes';

export class BaseAPI {
  _endpoint;
  _headers;

  constructor(request) {
    this.request = request;
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun);
  }

  parseStatus(response) {
    return response.status();
  }

  async parseBody(response) {
    return await response.json();
  }

  async parseText(response) {
    return await response.text();
  }

  async parseIdFromBody(response) {
    const body = await this.parseBody(response);

    return body.id;
  }

  async assertResponseCode(response, code) {
    await this.step(`Assert the code ${code} is returned`, async () => {
      expect(this.parseStatus(response)).toEqual(code);
    });
  }

  async assertSuccessResponseCode(response) {
    await this.assertResponseCode(response, SUCCESS_CODE);
  }

  async assertUnprocessableEntityResponseCode(response) {
    await this.assertResponseCode(response, UNPROCESSABLE_ENTITY_CODE);
  }

  async assertNotFoundCode(response) {
    await this.assertResponseCode(response, NOT_FOUND_CODE);
  }

  async assertUnauthorizedResponseCode(response) {
    await this.assertResponseCode(response, UNAUTHORIZED_RESPONSE_CODE);
  }

  async assertBodyIsNotEmpty(response) {
    await this.step(`Assert response body is not empty`, async () => {
      const body = await this.parseBody(response);
      expect(body).toBeTruthy();
      if (Array.isArray(body)) {
        expect(body.length).toBeGreaterThan(0);
      } else {
        expect(Object.keys(body).length).toBeGreaterThan(0);
      }
    });
  }

  async assertErrorMessageInResponseBody(response, message, key) {
    await this.step(
      `Assert response body contains error message ${key}:${message}`,
      async () => {
        const body = await this.parseBody(response);
        console.log('body', body);
        expect(`${key}:${body.errors[key]}`).toEqual(message);
      },
    );
  }

  async assertNotFoundMessage(response) {
    await this.step(`Assert "Not Found" message is returned'`, async () => {
      const text = await this.parseText(response);

      expect(text).toBe('Not Found');
    });
  }
}
