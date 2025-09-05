abstract class ValueObjectBase<T> {
  protected readonly value: T;

  protected constructor(value: T) {
    this.value = value;
    this.validate(value);
  }

  protected abstract validate(value: T): void;

  public get(): T {
    return this.value;
  }
}

export { ValueObjectBase };
