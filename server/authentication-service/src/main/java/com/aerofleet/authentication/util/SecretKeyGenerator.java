package com.aerofleet.authentication.util;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Encoders;

public class SecretKeyGenerator {

    public static void main(String[] args) {

        var key = Jwts.SIG.HS256.key().build();

        String secret = Encoders.BASE64.encode(key.getEncoded());

        System.out.println(secret);
    }
}