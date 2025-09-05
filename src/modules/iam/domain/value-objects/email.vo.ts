import { ValueObjectBase } from '../../../../shared/domain/value-object.base';

class Email extends ValueObjectBase<string> {
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  private constructor(email: string) {
    super(email);
  }

  protected validate(email: string): void {
    if (!Email.EMAIL_REGEX.test(email)) {
      throw new Error('Invalid email format');
    }
  }

  public static create(email: string): Email {
    return new Email(email);
  }
}

export { Email };
