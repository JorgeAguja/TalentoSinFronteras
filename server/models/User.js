/**
 * Represents a platform user or administrator.
 */
export class User {
  constructor({
    id,
    name,
    email,
    password,
    role = 'user',
    status = 'active',
    accountType = 'Independiente',
    city = 'Usme',
    responsibleName,
    businessName,
    nit = '',
    phone = '',
    address = '',
    createdAt
  }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.status = status;
    this.accountType = accountType;
    this.city = city;
    this.responsibleName = responsibleName || name;
    this.businessName = businessName || name;
    this.nit = nit;
    this.phone = phone;
    this.address = address;
    this.createdAt = createdAt || new Date().toISOString();
  }

  displayName() {
    return this.businessName || this.responsibleName || this.name;
  }

  toPublic() {
    const safeUser = { ...this };
    delete safeUser.password;
    safeUser.displayName = this.displayName();
    return safeUser;
  }
}
