function domainName(url){
  {const arr1 = url.split('//');
    const arr2 = arr1.length > 1 ? arr1[1].split('.') : arr1[0].split('.');
    console.log(arr1[1]);
  
  if (arr2[0] === "www") {
    return arr2[1];
  } else {
    return arr2[0];
  }}
  
}

const arr3 = [
  // 1. Standard & Subdomains
  "example.com",
  "https://example.com",
  "https://example.com",
  "https://example.com",

  // 2. Protocols & Slashes
  "http://example.com",
  "https://example.com",
  "HTTPS://UPPERCASE.COM",
  "https://example.com",
  "ftp://https://example.com",
  "ws://https://example.com",

  // 3. Paths, Queries, Fragments & Ports
  "https://example.com",
  "https://example.com",
  "https://example.com",
  "https://example.com",
  "https://example.com#section-2",
  "https://example.com",

  // 4. Multi-part Country Code TLDs (ccTLDs) & Newer TLDs
  "bbc.co.uk",
  "www.gov.rw",
  "https://example.com.au",
  "startup.io",
  "platform.ai",
  "verylongtld.photography",

  // 5. Special Characters & Punycode (IDNs)
  "my-hyphenated-domain.com",
  "123-numeric.org",
  "xn--bcher-kva.example",      // Punycode for bücher.example
  "münchen.de",                 // Unicode / IDN
  "пример.рф",                  // Cyrillic IDN

  // 6. Auth Credentials & Email-like Strings (Common Regex Traps)
  "https://example.com",
  "https://example.com",
  "contact@example.com",

  // 7. Edge Cases & Non-Domains (Negative / Local Tests)
  "localhost",
  "localhost:3000",
  "http://192.168.1.1",
  "http://127.0.0",
  "http://[2001:db8::1]:8080"
]


console.log(domainName("ekjmjbimk0e61vgq1ymvv9v-r69.net/img/"));
