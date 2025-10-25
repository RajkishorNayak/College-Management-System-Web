package cms1.cms.config;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Collection;

@Component
public class CustomAuthenticationSuccessHandler implements AuthenticationSuccessHandler {

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
                                        Authentication authentication) throws IOException, ServletException {
        String redirectUrl = "/dashboard"; // Default redirect
        Collection<? extends GrantedAuthority> authorities = authentication.getAuthorities();
        for (GrantedAuthority grantedAuthority : authorities) {
            String authorityName = grantedAuthority.getAuthority();
            if ("ADMIN".equals(authorityName)) {
                redirectUrl = "/admin/dashboard";
                break;
            } else if ("FACULTY".equals(authorityName)) {
                redirectUrl = "/faculty/dashboard";
                break;
            } else if ("STUDENT".equals(authorityName)) {
                redirectUrl = "/student/dashboard";
                break;
            }
        }
        new SimpleUrlAuthenticationSuccessHandler(redirectUrl).onAuthenticationSuccess(request, response, authentication);
    }
}