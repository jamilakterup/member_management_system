import mongoose, { Schema, Document, Model } from 'mongoose';

// User Schema
export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  photo?: string;
  address: string;
  role: 'admin' | 'user';
  adminLevel?: 'district' | 'upazila' | 'union';
  parentId?: mongoose.Types.ObjectId;
  password: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    photo: { type: String },
    address: { type: String, required: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    adminLevel: { type: String, enum: ['district', 'upazila', 'union'] },
    parentId: { type: Schema.Types.ObjectId, ref: 'User' },
    password: { type: String, required: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true }
);

// Location Schema (District/Upazila/Union)
export interface ILocation extends Document {
  name: string;
  type: 'district' | 'upazila' | 'union';
  parentId?: mongoose.Types.ObjectId;
  adminId: mongoose.Types.ObjectId;
  createdAt: Date;
}

const locationSchema = new Schema<ILocation>(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ['district', 'upazila', 'union'], required: true },
    parentId: { type: Schema.Types.ObjectId, ref: 'Location' },
    adminId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

// Contact Schema (People at unions)
export interface IContact extends Document {
  name: string;
  phone: string;
  email: string;
  photo?: string;
  address: string;
  unionId: mongoose.Types.ObjectId;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const contactSchema = new Schema<IContact>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    photo: { type: String },
    address: { type: String, required: true },
    unionId: { type: Schema.Types.ObjectId, ref: 'Location', required: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true }
);

// Task Schema
export interface ITask extends Document {
  title: string;
  description: string;
  assignedTo: mongoose.Types.ObjectId;
  createdBy: mongoose.Types.ObjectId;
  dueDate: Date;
  nextFollowUpDate: Date;
  status: 'pending' | 'done';
  followUpHistory: Array<{
    date: Date;
    notes: string;
    createdBy: mongoose.Types.ObjectId;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true },
    description: { type: String },
    assignedTo: { type: Schema.Types.ObjectId, ref: 'Contact', required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    dueDate: { type: Date, required: true },
    nextFollowUpDate: { type: Date },
    status: { type: String, enum: ['pending', 'done'], default: 'pending' },
    followUpHistory: [
      {
        date: { type: Date, default: Date.now },
        notes: String,
        createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
      },
    ],
  },
  { timestamps: true }
);

// Notification Schema
export interface INotification extends Document {
  userId: mongoose.Types.ObjectId;
  taskId: mongoose.Types.ObjectId;
  message: string;
  type: 'followup' | 'reminder';
  read: boolean;
  createdAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    taskId: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['followup', 'reminder'], default: 'reminder' },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// AccessToken Schema (for View-Only Users)
export interface IAccessToken extends Document {
  token: string;
  createdBy: mongoose.Types.ObjectId;
  expiresAt: Date;
  status: 'active' | 'revoked';
  createdAt: Date;
}

const accessTokenSchema = new Schema<IAccessToken>(
  {
    token: { type: String, required: true, unique: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    expiresAt: { type: Date, required: true },
    status: { type: String, enum: ['active', 'revoked'], default: 'active' },
  },
  { timestamps: true }
);

// PasswordReset Schema (for password reset tokens)
export interface IPasswordReset extends Document {
  email: string;
  token: string;
  expiresAt: Date;
  used: boolean;
  createdAt: Date;
}

const passwordResetSchema = new Schema<IPasswordReset>(
  {
    email: { type: String, required: true },
    token: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    used: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Create or get models
export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', userSchema);
export const Location: Model<ILocation> = mongoose.models.Location || mongoose.model<ILocation>('Location', locationSchema);
export const Contact: Model<IContact> = mongoose.models.Contact || mongoose.model<IContact>('Contact', contactSchema);
export const Task: Model<ITask> = mongoose.models.Task || mongoose.model<ITask>('Task', taskSchema);
export const Notification: Model<INotification> = mongoose.models.Notification || mongoose.model<INotification>('Notification', notificationSchema);
export const AccessToken: Model<IAccessToken> = mongoose.models.AccessToken || mongoose.model<IAccessToken>('AccessToken', accessTokenSchema);
export const PasswordReset: Model<IPasswordReset> = mongoose.models.PasswordReset || mongoose.model<IPasswordReset>('PasswordReset', passwordResetSchema);
