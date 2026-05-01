import bcrypt from "bcrypt";
import { StatusCodes } from "http-status-codes";
import { envVars } from "../../config/env";
import AppError from "../../errorHandlers/AppError";
import { IUser } from "./user.interface";
import { User } from "./user.model";

const createUser = async (payload: IUser) => {
  // 1. Check existing user
  const existingUser = await User.findOne({ email: payload.email });

  if (existingUser) {
    // 2. Handle status-based logic
    if (existingUser.isActive === "BLOCKED") {
      throw new AppError(
        StatusCodes.FORBIDDEN,
        "This user is blocked. Please contact support."
      );
    }

    if (existingUser.isActive === "INACTIVE") {
      throw new AppError(
        StatusCodes.UNAUTHORIZED,
        "This user is inactive. Please verify your account."
      );
    }

    if (existingUser.isDeleted === true) {
      throw new AppError(
        StatusCodes.UNAUTHORIZED,
        "This user is Deleted."
      );
    }

    // ACTIVE user
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "User with this email already exists!"
    );
  }

  // 3. Hash password
  const hashedPassword = await bcrypt.hash(payload.password as string, Number(envVars.BCRYPT_SALT));

  // 4. Replace plain password with hashed password
  payload.password = hashedPassword as string;

  // 5. Create user
  const result = await User.create(payload);

  return result;
};


// const getAllUsersFromDB = async (query: Record<string, unknown>) => {
//   // Using a QueryBuilder is a best practice to keep this dry
//   const userQuery = new QueryBuilder(User.find().populate("wallet"), query)
//     .search(["name", "email", "phone"]) // Fields to search
//     .filter()
//     .sort()
//     .paginate()
//     .fields();

//   const result = await userQuery.modelQuery;
//   const meta = await userQuery.countTotal();

//   return {
//     meta,
//     result,
//   };
// };


// const getSingleUserFromDB = async (id: string) => {
//   const result = await User.findById(id).populate("wallet");
  
//   if (!result || result.isDeleted) {
//     throw new AppError(httpStatus.NOT_FOUND, "User not found!");
//   }
  
//   return result;
// };


// const updateUserIntoDB = async (id: string, payload: Partial<IUser>) => {
//   // Check if user exists and is not deleted
//   const isUserExist = await User.findById(id);
  
//   if (!isUserExist || isUserExist.isDeleted) {
//     throw new AppError(httpStatus.NOT_FOUND, "User not found!");
//   }

//   // Handle nested objects (like auths) if you decide to update them specifically
//   // For now, we do a direct update
//   const result = await User.findByIdAndUpdate(id, payload, {
//     new: true,
//     runValidators: true,
//   });

//   return result;
// };


// const deleteUserFromDB = async (id: string) => {
//   const isUserExist = await User.findById(id);

//   if (!isUserExist || isUserExist.isDeleted) {
//     throw new AppError(httpStatus.NOT_FOUND, "User not found!");
//   }

//   // Best Practice: Use soft delete instead of permanent removal
//   const result = await User.findByIdAndUpdate(
//     id,
//     { isDeleted: true, isActive: "INACTIVE" },
//     { new: true }
//   );

//   return result;
// };

export const UserServices = {
 createUser,
};
