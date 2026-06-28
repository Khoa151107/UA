<<<<<<< HEAD
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Cấu hình Firebase lấy từ tài khoản của Khoa
const firebaseConfig = {
  apiKey: "AIzaSyAbdO3ntl_f37-X51H_r4g_MBWVL_wnew_W8_Pk", // Cắt bớt hiển thị bảo mật
  authDomain: "uni-as.firebaseapp.com",
  projectId: "uni-as",
  storageBucket: "uni-as.firebasestorage.app",
  messagingSenderId: "62599056242",
  appId: "1:62599056242:web:dd61d9a24c56ad8bbdf9c2" 
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);

// Khởi tạo Database Firestore để lưu bài viết diễn đàn
=======
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Cấu hình Firebase lấy từ tài khoản của Khoa
const firebaseConfig = {
  apiKey: "AIzaSyAbdO3ntl_f37-X51H_r4g_MBWVL_wnew_W8_Pk", // Cắt bớt hiển thị bảo mật
  authDomain: "uni-as.firebaseapp.com",
  projectId: "uni-as",
  storageBucket: "uni-as.firebasestorage.app",
  messagingSenderId: "62599056242",
  appId: "1:62599056242:web:dd61d9a24c56ad8bbdf9c2" 
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);

// Khởi tạo Database Firestore để lưu bài viết diễn đàn
>>>>>>> a741c57b9642e82e263627897de971e7ff07527d
export const db = getFirestore(app);