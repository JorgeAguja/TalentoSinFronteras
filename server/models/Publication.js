/**
 * Product, service or news publication shared by the community.
 */
export class Publication {
  constructor({ id, title, type, category, description, contactEmail, phone, ownerId, ownerName, image, views = 0, status = 'active', createdAt }) {
    this.id = id;
    this.title = title;
    this.type = type;
    this.category = category;
    this.description = description;
    this.contactEmail = contactEmail;
    this.phone = phone;
    this.ownerId = ownerId;
    this.ownerName = ownerName;
    this.image = image;
    this.views = views;
    this.status = status;
    this.createdAt = createdAt || new Date().toISOString();
  }

  isVisible() {
    return this.status === 'active';
  }
}
