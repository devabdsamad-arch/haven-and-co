export type Location = {
  city:    string
  country: string
  count:   number
  image:   string
  href:    string
}

const locations: Location[] = [
  {
    city:    'Tokyo',
    country: 'Japan',
    count:   14,
    image:   'https://lh3.googleusercontent.com/aida-public/AB6AXuBgdW5-lJhOE9Hq9tAf1v6gcBMDUeZ8dnpcOIsjGJzL6ag1QNll2yhwNNP4snC5tfGypF0D6PiTOlMIwq-vuK4TfxwiRdCmqeAldo0ihNWioDvUDZ_ndv6KVev_17AVqLN_jPmCEmx0iZ_WavK2qhdvTGjVJwCNQ8-T7x9Djo5QvaL3cfq98ODMjJCe7pRzLoXaNINWsntFtgUgoMKCDWkeck5HRuVYDC2TxNKnMMCjPUPcO4Td9jlsJC38TmJoL_-Io-OY0vy1vgs',
    href:    '/buy?location=tokyo',
  },
  {
    city:    'London',
    country: 'United Kingdom',
    count:   26,
    image:   'https://lh3.googleusercontent.com/aida-public/AB6AXuA_lQiq-dRcvkSsJJCwBgNJhHbzX25zAftFO8MaJ2FqOYoz8HU4uOiVhkFsTWuaGNeMeas7T1qTn4FjaY3qobaHFRYMBAI7i3rjh6praGj9A4nKWZYHhgehQDdV-ZP9uoyQuGq9UlI8arcCpUtJMf4vOtktoVOvo1HPOnbmctFvAsqvQXvZvlHTTk3KslIBxhHEjr2k-mAw6CFvoXtq99-f9FQ69-sl7KN4A1DH9_Xi-x1sYKpqC61Ob_8U_NJtLe-8saVrE-dM60E',
    href:    '/buy?location=london',
  },
  {
    city:    'Sydney',
    country: 'Australia',
    count:   9,
    image:   'https://lh3.googleusercontent.com/aida-public/AB6AXuBYSnhtTkl16Vnc5iRTL8bLcy0LIOPp19d_2Orr-onfnnZ0D8Mz4X-UpJVgdmz2c_gRjhL41b397J4PjOnWeU6xU7ZjoRUuMV0iqc3PSRGjQsTjsiv12_PwcbX8_6BNerrw_dBQecPOmvQADKDIH5_E3xdC-yEJIeF76uXnzBqN-ALpNF-tpHl1GuG3QZiSv-7b8IxsnCGiPEQtIxya_IGQjxoIXP5NcYE1W2QnQPdF4wnaW7IQhMEFOY9obyXhm44Ut7LKBT8jIPU',
    href:    '/buy?location=sydney',
  },
  {
    city:    'New York',
    country: 'USA',
    count:   31,
    image:   'https://lh3.googleusercontent.com/aida-public/AB6AXuAaDDzyej3DKjjSbkFQBfOLNfZCcr1ZF3WZ9hxYtU5lnkKk4c6xJeUTzSR1Lkyfk-HsTyd-qtRB2QKOvdk_qX1dZ9VM7QpS7WgASZyi1Z-V2tOlJ0RNJmNwgf4PUimS6egNAyy7VAXCVV8SYnmXwhbSVEPmHb2Metm6P17KrEOxqterFH2V13mWaN-NfVikZEPLQJEYsArhoenWwslbw0Zwd4-P6wG5ZdmLVjbl70XGUo6zSFsxh94P7i1RlvZDrrUjMdXalyeJZBI',
    href:    '/buy?location=new-york',
  },
  {
    city:    'Paris',
    country: 'France',
    count:   19,
    image:   'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80',
    href:    '/buy?location=paris',
  },
  {
    city:    'Dubai',
    country: 'UAE',
    count:   22,
    image:   'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
    href:    '/buy?location=dubai',
  },
]

export default locations