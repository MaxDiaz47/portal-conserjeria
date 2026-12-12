import * as chai from 'chai';
const expect = chai.expect;
import generateRandomSalt from '../../utils/randomSalt.js';

describe('generateRandomSalt', () => {
  it('genera una sal, string de 10 caracteres', async () => {
    const salt = await generateRandomSalt(); 
    expect(salt).to.be.a('string');
    expect(salt).to.have.lengthOf(10);
  });

  it('debe contener un caracter válido', async () => {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[{]}|;:,<.>/?';
    const salt = await generateRandomSalt();
    for (let i = 0; i < salt.length; i++) {
      expect(charset.includes(salt[i])).to.be.true;
    }
  });
});