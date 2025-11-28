import { AuthService } from '../src/services/auth.service';
import { OAuth2Client } from 'google-auth-library';
import * as jwt from 'jsonwebtoken'; // تعديل هنا: إضافة * as

// Mocks
jest.mock('google-auth-library');
jest.mock('jsonwebtoken');

describe('AuthService', () => {
  let authService: AuthService;
  let mockUserRepo: any;

  beforeEach(() => {
    // Create a simple object mock for the repository
    mockUserRepo = {
        findByGoogleId: jest.fn(),
        create: jest.fn(),
        findById: jest.fn()
    };
    
    authService = new AuthService();
    // Inject the mock manually
    (authService as any).userRepository = mockUserRepo;
  });

  it('should throw error if Google token is invalid', async () => {
    (OAuth2Client as any).prototype.verifyIdToken = jest.fn().mockRejectedValue(new Error('Invalid Token'));
    await expect(authService.loginWithGoogle('fake_token')).rejects.toThrow();
  });

  it('should return user and token if Google login is valid', async () => {
    // 1. Mock Google Response
    (OAuth2Client as any).prototype.verifyIdToken = jest.fn().mockResolvedValue({
        getPayload: () => ({ 
            sub: 'google_123', 
            email: 'test@test.com', 
            name: 'Test User', 
            picture: 'pic.jpg' 
        })
    });

    // 2. Mock Repository Logic
    // Step A: Find returns undefined (user not found)
    mockUserRepo.findByGoogleId.mockResolvedValue(undefined);
    
    // Step B: Create returns a user object
    const createdUser = { id: 'new_user_id', email: 'test@test.com', google_id: 'google_123' };
    mockUserRepo.create.mockResolvedValue(createdUser);

    // 3. Mock JWT
    (jwt.sign as jest.Mock).mockReturnValue('mocked_jwt_token');

    // Run
    const result = await authService.loginWithGoogle('valid_token');

    // Assert
    expect(result.user).toEqual(createdUser);
    expect(result.token).toBe('mocked_jwt_token');
    expect(mockUserRepo.create).toHaveBeenCalled();
  });
});