import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/helpers/sendVerifivationEmail";
import { success } from "zod";

export async function POST(request: Request) {
  await dbConnect();

  try {
    const { username, email, password } = await request.json();
    const existingUserVerifyByUser = await UserModel.findOne({
      username,
      isverified: true,
    });
    if (existingUserVerifyByUser) {
      return Response.json(
        { success: false, message: "Username already exists" },
        { status: 400 }
      );
    }

    const existingUserByEmail = await UserModel.findOne({ email });
    const verifycode = Math.floor(100000 + Math.random() * 900000).toString();

    if (existingUserByEmail) {
      if (existingUserByEmail.isverified) {
        return Response.json(
          { success: false, message: "Email already exists" },
          { status: 400 }
        );
      }
      else {
        const hasedPassword = await bcrypt.hash(password, 10);
        existingUserByEmail.password = hasedPassword;
        existingUserByEmail.verifycode= verifycode;
        existingUserByEmail.verifyCodeExpiry= new Date(Date.now() + 3600000); // 1 hour from now
        await existingUserByEmail.save();
      }
    } else {
      const hasedPassword = await bcrypt.hash(password, 10);
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + 1); // Set expiry time to 1 hour from now
      const newUser = await new UserModel({
        username,
        email,
        password: hasedPassword,
        verifycode: verifycode,
        verifyCodeExpiry: expiryDate,
        isverified: false,
        isAcceptingMessage: true,
        message: [],
      });

      await newUser.save();
    }

    const userResponse = await sendVerificationEmail(
      username,
      email,
      verifycode
    );
    if (!userResponse.success) {
      return Response.json(
        { success: true, message: userResponse.message },
        { status: 500 }
      );
    }

    return Response.json(
      {
        success: true,
        message: "User Registered Succesfully ",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in sign-up route:", error);
    return Response.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
