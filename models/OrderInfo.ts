export class OrderInfo {
  constructor(
    readonly name: string,
    readonly country: string,
    readonly city: string,
    readonly creditCard: string,
    readonly month: string,
    readonly year: string,
  ) {}
}
