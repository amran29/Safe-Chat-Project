import { OAuth2Client } from 'google-auth-library';
import * as jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/user.repository';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

const client = new OAuth2Client(GOOGLE_CLIENT_ID);

export class AuthService {
  private userRepository: UserRepository;

  // التعديل الجوهري هنا: السماح بحقن الـ Repository
  constructor(repo?: UserRepository) {
    this.userRepository = repo || new UserRepository();
  }

  async loginWithGoogle(idToken: string) {
    const ticket = await client.verifyIdToken({
      idToken: idToken,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      throw new Error('Invalid Google Token');
    }

    const googleId = payload.sub;
    const email = payload.email;
    const name = payload.name || 'User';
    const avatar = payload.picture;

    let user = await this.userRepository.findByGoogleId(googleId);

    if (!user) {
      user = await this.userRepository.create({
        google_id: googleId,
        email,
        name,
        avatar,
      });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return { user, token };
  }
}