import {BaseEntity} from '../../../shared/infrastructure/base-entity';

export class Patient implements BaseEntity
{
  constructor( patient:{id: number, firstName: string,
              lastName: string, photoUrl: string,
              birthDate: Date}) {
    this._id = Number(patient.id);
    this._firstName = patient.firstName;
    this._lastName = patient.lastName;
    this._photoUrl = patient.photoUrl;
    this._birthDate = patient.birthDate;
  }

  /**
   * The unique identifier for the patient.
   */
  private _id: number | undefined;

  get id(): number {
    return <number>this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  /**
   * The first name of the patient
   */
  private _firstName: string | undefined;

  get firstName(): string {
    return <string>this._firstName;
  }

  set firstName(value: string) {
    this._firstName = value;
  }

  /**
   * The last name of the patient.
   */
  private _lastName: string | undefined;

  get lastName(): string {
    return <string>this._lastName;
  }

  set lastName(value: string) {
    this._lastName = value;
  }

  /**
   * The photo url of the examiner.
   */
  private _photoUrl: string | undefined;

  get photoUrl(): string {
    return <string>this._photoUrl;
  }

  set photoUrl(value: string) {
    this._photoUrl = value;
  }

  /**
   * The birthdate of the examiner.
   */
  private _birthDate: Date | undefined;

  get birthDate(): Date {
    return <Date>this._birthDate;
  }

  set birthDate(value: Date) {
    this._birthDate = value;
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

