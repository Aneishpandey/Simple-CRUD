// first step to create this project . at first define this . 

export interface User{
  id: number;
  name:string;
  username: string;
  email:string;
  phone: string;
  website:string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
}
// for creating a new user 
export interface CreateUserData{
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

export interface UpdateUserData {
  id: number;
  name?: string;
  username?: string;
  email?: string;
  phone?: string;
  website?: string;

}