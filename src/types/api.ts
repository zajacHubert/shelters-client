export type NeedStatus = 'urgent' | 'moderate' | 'no_rush';
export type NeedSortBy = 'status' | 'title' | 'shelterName' | 'createdAt';
export type SortOrder = 'ASC' | 'DESC';

export interface Address {
  postalCode: string;
  city: string;
  street: string;
  houseNumber: string;
  apartmentNumber?: string;
}

export interface Shelter {
  id: string;
  name: string;
  phoneNumber: string;
  address: Address;
  deliverySameAsAddress: boolean;
  deliveryAddress: Address;
  createdAt: string;
  updatedAt: string;
}

export interface Need {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  purchaseLink?: string;
  quantity?: number;
  status: NeedStatus;
  shelterId: string;
  shelter: Shelter;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface NeedsQueryParams {
  page?: number;
  limit?: number;
  sortBy?: NeedSortBy;
  sortOrder?: SortOrder;
}

export interface SheltersQueryParams {
  page?: number;
  limit?: number;
}

export interface CreateNeedData {
  title: string;
  description?: string;
  imageUrl?: string;
  purchaseLink?: string;
  quantity?: number;
  status: NeedStatus;
  shelterId: string;
}

export type UpdateNeedData = Partial<CreateNeedData>;

export interface CreateShelterData {
  name: string;
  phoneNumber: string;
  address: Address;
  deliverySameAsAddress: boolean;
  deliveryAddress?: Address;
}

export type UpdateShelterData = Partial<CreateShelterData>;
