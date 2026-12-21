package kr.swdl.sprint2.auth;

import kr.swdl.sprint2.util.properties.AccountRole;
import kr.swdl.sprint2.user.vo.User;
import org.jspecify.annotations.Nullable;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.ArrayList;
import java.util.Collection;

public class UserLoginDetail implements UserDetails {
    private AccountRole accountRole;
    private User user;

    public UserLoginDetail(User user, AccountRole accountRoll) {
        this.user = user;
        this.accountRole = accountRoll;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        Collection<GrantedAuthority> authorities = new ArrayList<>();
        authorities.add(new GrantedAuthority() {
            @Override
            public @Nullable String getAuthority() {
                String role = accountRole.admin().authority();

                if(user.getAccountRole() == accountRole.user().code())
                    role = accountRole.user().authority();

                return role;
            }
        });
        return authorities;
    }

    @Override
    public @Nullable String getPassword() {
        return user.getPassword();
    }

    @Override
    public String getUsername() {
        return user.getId();
    }

    public String getNickname() {
        return user.getNickname();
    }

    public int getAccountNumber() {
        return user.getAccountNumber();
    }
}
