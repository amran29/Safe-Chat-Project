import { canDeleteMessage } from '../src/services/message.policy';

describe('Message Policy', () => {
  it('should return true if user is the owner', () => {
    const result = canDeleteMessage('user_1', 'user_1');
    expect(result).toBe(true);
  });

  it('should return false if user is NOT the owner', () => {
    const result = canDeleteMessage('user_1', 'user_2');
    expect(result).toBe(false);
  });
});