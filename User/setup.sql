CREATE TABLE userT (
    ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
    Rang BOOLEAN NOT NULL DEFAULT 0,
    vezeteknev VARCHAR(50) NOT NULL,
    keresztnev VARCHAR(50) NOT NULL,
    email VARCHAR(320) NOT NULL,
    telefonszam INT NOT NULL,
    szuletesiDatum DATE NOT NULL DEFAULT "1900-01-01",
    regisztracioDatuma DATE NOT NULL DEFAULT "2026-11-30",
    jelszo TEXT NOT NULL
)ENGINE InnoDB COLLATE utf8mb4_hungarian_ci;

INSERT INTO userT (ID, Rang, vezeteknev, keresztnev, email, telefonszam, szuletesiDatum, regisztracioDatuma, jelszo) VALUES 
(1, 1, 'Kovács', 'János', 'kovacs.janos@example.hu', 301234567, '1985-04-12', '2026-10-01', '$2y$10$eImiTXuWVxfM37uY4JANjQ=='),
(2, 0, 'Nagy', 'Anna', 'nagy.anna@example.hu', 202345678, '1992-08-23', '2026-10-03', '$2y$10$k9L2mNpQrStUvWxYz1234O=='),
(3, 0, 'Szabó', 'Péter', 'szabo.peter@example.hu', 703456789, '1978-11-05', '2026-10-05', '$2y$10$aBcDeFgHiJkLmNoPqRsTuV=='),
(4, 0, 'Tóth', 'Eszter', 'toth.eszter@example.hu', 304567890, '1995-02-14', '2026-10-08', '$2y$10$wXyZ0123456789AbCdEfGh=='),
(5, 1, 'Horváth', 'Gábor', 'horvath.gabor@example.hu', 205678901, '1980-06-30', '2026-10-10', '$2y$10$IjKlMnOpQrStUvWxYzAbCd=='),
(6, 0, 'Varga', 'Katalin', 'varga.katalin@example.hu', 706789012, '1988-09-19', '2026-10-12', '$2y$10$EfGhIjKlMnOpQrStUvWxYz=='),
(7, 0, 'Kiss', 'László', 'kiss.laszlo@example.hu', 307890123, '1990-12-01', '2026-10-15', '$2y$10$0123456789AbCdEfGhIjKl=='),
(8, 0, 'Molnár', 'Zsófia', 'molnar.zsofia@example.hu', 208901234, '1998-03-25', '2026-10-18', '$2y$10$MnOpQrStUvWxYz01234567=='),
(9, 0, 'Németh', 'Balázs', 'nemeth.balazs@example.hu', 709012345, '1983-07-11', '2026-10-20', '$2y$10$89AbCdEfGhIjKlMnOpQrSt=='),
(10, 0, 'Farkas', 'Réka', 'farkas.reka@example.hu', 301122334, '1994-05-17', '2026-10-22', '$2y$10$UvWxYz0123456789AbCdEf=='),
(11, 0, 'Balogh', 'Tamás', 'balogh.tamas@example.hu', 202233445, '1975-10-29', '2026-10-25', '$2y$10$GhIjKlMnOpQrStUvWxYz01=='),
(12, 0, 'Papp', 'Dóra', 'papp.dora@example.hu', 703344556, '2000-01-08', '2026-10-28', '$2y$10$23456789AbCdEfGhIjKlMn=='),
(13, 1, 'Takács', 'Zoltán', 'takacs.zoltan@example.hu', 304455667, '1982-11-16', '2026-11-01', '$2y$10$OpQrStUvWxYz0123456789=='),
(14, 0, 'Juhász', 'Viktória', 'juhasz.viktoria@example.hu', 205566778, '1991-04-03', '2026-11-04', '$2y$10$AbCdEfGhIjKlMnOpQrStUv=='),
(15, 0, 'Lakatos', 'Attila', 'lakatos.attila@example.hu', 706677889, '1987-08-14', '2026-11-07', '$2y$10$WxYz0123456789AbCdEfGh=='),
(16, 0, 'Mészáros', 'Boglárka', 'meszaros.boglarka@example.hu', 307788990, '1996-12-22', '2026-11-10', '$2y$10$IjKlMnOpQrStUvWxYz0123=='),
(17, 0, 'Oláh', 'Dániel', 'olah.daniel@example.hu', 208899001, '1993-06-09', '2026-11-14', '$2y$10$456789AbCdEfGhIjKlMnOp=='),
(18, 0, 'Simon', 'Petra', 'simon.petra@example.hu', 709900112, '1999-09-27', '2026-11-18', '$2y$10$QrStUvWxYz0123456789Ab=='),
(19, 0, 'Rácz', 'Máté', 'racz.mate@example.hu', 301212121, '1989-02-02', '2026-11-24', '$2y$10$CdEfGhIjKlMnOpQrStUvWx=='),
(20, 0, 'Fekete', 'Csilla', 'fekete.csilla@example.hu', 203434343, '1984-07-31', '2026-11-30', '$2y$10$Yz0123456789AbCdEfGhIj==');
