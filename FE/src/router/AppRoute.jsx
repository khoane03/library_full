import { BrowserRouter, Route, Routes } from "react-router";
import { MainLayout } from "../layout/MainLayout";
import { AuthLayout } from "../layout/AuthLayout";
import { LoginPage } from "../page/auth/LoginPage";
import { SignUpPage } from "../page/auth/SignUp";
import OverView from "../page/home/OverView";
import UserManagement from "../page/home/UserManagement";
import BooksManagement from "../page/home/BooksManagement";
import BorrowManagement from "../page/home/BorrowManagement";
import CategoryManagement from "../page/home/CategoryManagement";
import Info from "../page/home/Info";
import BookList from "../page/home/BookList";
import BorrowUser from "../page/home/BorrowUser";
import BorrowRequestsManagement from "../page/home/BorrowRequestsManagement";
import { PrivateRoute } from "./PrivateRoute";
import UserBorrowRequests from "../page/home/UserBorrowRequest";
const AppRoute = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PrivateRoute />}>
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<BookList />} />
                        <Route path="/overview" element={<OverView />} />
                        <Route path="/user" element={<UserManagement />} />
                        <Route path="/books" element={<BooksManagement />} />
                        <Route path="/borrow" element={<BorrowManagement />} />
                        <Route path="/category" element={<CategoryManagement />} />
                        <Route path="/info" element={<Info />} />
                        <Route path="/books-list" element={<BookList />} />
                        <Route path="/borrow-user" element={<BorrowUser />} />
                        <Route path="/borrow-user/:id" element={<BorrowUser />} />
                        <Route path="/request" element={<BorrowRequestsManagement />} />
                        <Route path="/user-request" element={<UserBorrowRequests/>}/>
                    </Route>
                </Route>
                <Route path="/auth" element={<AuthLayout />} >
                    <Route index element={<LoginPage />} />
                    <Route path="register" element={<SignUpPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}


export default AppRoute;