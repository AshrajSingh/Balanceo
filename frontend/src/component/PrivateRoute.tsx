import { useRecoilValue } from "recoil";
import { authAtom } from "../store/userAtom.js";
import { Navigate } from "react-router-dom";
import { type ReactNode } from "react";

type RouteProps = {
  children: ReactNode;
  allowWhenLoggedIn?: boolean;
};

export function PublicRoute({ children, allowWhenLoggedIn = false }: RouteProps) {
  const auth = useRecoilValue(authAtom)

  if (!auth.isChecked) {
    return (
      <div style={{
        height: '100vh',
        backgroundColor: '#000',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.2rem'
      }}>
        Loading BALANCEO...
      </div>
    );
  }
  if (allowWhenLoggedIn) {
    return children;
  }
  return auth.isLoggedIn ? <Navigate to={"/dashboardPage"} replace /> : children
}

export default function PrivateRoute({ children }:RouteProps) {
  const auth = useRecoilValue(authAtom)

  if (!auth.isChecked) {
    return (
      <div style={{
        height: '100vh',
        backgroundColor: '#000',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.2rem',
        width: '100vw'
      }}>
        Loading BALANCEO...
      </div>
    );
  }
  return auth.isLoggedIn ? children : <Navigate to={"/login"} replace />
}