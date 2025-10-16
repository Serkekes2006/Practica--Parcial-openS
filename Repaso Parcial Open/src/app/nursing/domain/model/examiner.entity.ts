import {BaseEntity} from '../../../shared/infrastructure/base-entity';

export class Examiner implements BaseEntity
{
  constructor( examiner:{id: number, firstName: string,
    lastName: string, nationalProviderIdentifier: string}) {
    this._id = Number(examiner.id);
    this._firstName = examiner.firstName;
    this._lastName = examiner.lastName;
    this._nationalProviderIdentifier = examiner.nationalProviderIdentifier;
  }

  /**
   * The unique identifier for the examiner.
   */
  private _id: number | undefined;

  get id(): number {
    return <number>this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  /**
   * The first name of the examiner
   */
  private _firstName: string | undefined;

  get firstName(): string {
    return <string>this._firstName;
  }

  set firstName(value: string) {
    this._firstName = value;
  }

  /**
   * The last name of the examiner.
   */
  private _lastName: string | undefined;

  get lastName(): string {
    return <string>this._lastName;
  }

  set lastName(value: string) {
    this._lastName = value;
  }

  /**
   * The national provider identifier of the examiner.
   */
  private _nationalProviderIdentifier: string | undefined;

  get nationalProviderIdentifier(): string {
    return <string>this._nationalProviderIdentifier;
  }

  set nationalProviderIdentifier(value: string) {
    this._nationalProviderIdentifier = value;
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

