window.CEH_QUESTIONS = [
  {
    "id": 1,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "TCP Flags",
    "difficulty": "Easy",
    "question": "Which TCP flag is used to initiate a connection and synchronize sequence numbers?",
    "options": [
      "ACK",
      "SYN",
      "FIN",
      "RST"
    ],
    "correctIndex": 1,
    "explanation": "The SYN flag initiates a TCP connection and synchronizes sequence numbers during the first step of the three-way handshake."
  },
  {
    "id": 2,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "TCP Handshake",
    "difficulty": "Easy",
    "question": "What is the correct order of the TCP three-way handshake?",
    "options": [
      "SYN -> SYN-ACK -> ACK",
      "SYN -> ACK -> FIN",
      "ACK -> SYN -> RST",
      "FIN -> SYN-ACK -> ACK"
    ],
    "correctIndex": 0,
    "explanation": "TCP establishes a connection with a three-way handshake: SYN from client, SYN-ACK from server, and ACK from client."
  },
  {
    "id": 3,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Host Discovery",
    "difficulty": "Easy",
    "question": "Which Nmap command performs host discovery only (no port scan)?",
    "options": [
      "nmap -sS 10.0.0.0/24",
      "nmap -sn 10.0.0.0/24",
      "nmap -sV 10.0.0.0/24",
      "nmap -O 10.0.0.0/24"
    ],
    "correctIndex": 1,
    "explanation": "nmap -sn performs ping/host discovery and skips port scanning, making it useful to find live hosts quickly."
  },
  {
    "id": 4,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Half-Open Scan",
    "difficulty": "Medium",
    "question": "Which scan is called half-open because it does not complete the TCP handshake?",
    "options": [
      "TCP Connect (-sT)",
      "SYN Scan (-sS)",
      "UDP Scan (-sU)",
      "ACK Scan (-sA)"
    ],
    "correctIndex": 1,
    "explanation": "SYN scan (-sS) sends SYN, receives SYN-ACK, then sends RST instead of ACK. The connection is never fully established, so it is stealthier."
  },
  {
    "id": 5,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Port State Closed",
    "difficulty": "Easy",
    "question": "What does a \"closed\" port mean in Nmap results?",
    "options": [
      "A firewall is filtering probes",
      "The host replied but no application is listening on that port",
      "The service is accepting connections",
      "The host is down"
    ],
    "correctIndex": 1,
    "explanation": "A closed port is reachable and responds (often with RST), but there is no service listening on it."
  },
  {
    "id": 6,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "OS Detection",
    "difficulty": "Medium",
    "question": "Which Nmap option enables OS fingerprinting?",
    "options": [
      "-sV",
      "-O",
      "-sn",
      "-p-"
    ],
    "correctIndex": 1,
    "explanation": "The -O option tells Nmap to perform OS detection by analyzing TCP/IP stack responses."
  },
  {
    "id": 7,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Version Detection",
    "difficulty": "Easy",
    "question": "Which Nmap switch detects service names and versions on open ports?",
    "options": [
      "-sV",
      "-sS",
      "-D",
      "-f"
    ],
    "correctIndex": 0,
    "explanation": "-sV probes open ports to identify the running service and its version, which helps map known vulnerabilities."
  },
  {
    "id": 8,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Timing Templates",
    "difficulty": "Medium",
    "question": "Which Nmap timing template is the fastest and most aggressive?",
    "options": [
      "-T0",
      "-T2",
      "-T3",
      "-T5"
    ],
    "correctIndex": 3,
    "explanation": "Nmap timing ranges from -T0 (paranoid) to -T5 (insane). -T5 is fastest but noisy and may miss results."
  },
  {
    "id": 9,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Packet Fragmentation",
    "difficulty": "Hard",
    "question": "Which Nmap option fragments packets to evade some firewalls/IDS?",
    "options": [
      "-D RND:10",
      "-f",
      "--spoof-mac 0",
      "-sA"
    ],
    "correctIndex": 1,
    "explanation": "The -f option splits packets into small fragments, which can bypass simple packet filters that do not reassemble traffic."
  },
  {
    "id": 10,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Decoy Scan",
    "difficulty": "Medium",
    "question": "What is the main purpose of Nmap decoy scanning (-D)?",
    "options": [
      "To encrypt scan traffic",
      "To mask the real source IP among fake decoy IPs",
      "To scan faster",
      "To bypass authentication"
    ],
    "correctIndex": 1,
    "explanation": "Decoy scanning (-D) mixes the real attacker IP with decoys, making it harder to identify the true scanner."
  },
  {
    "id": 11,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Scanning Methodology",
    "difficulty": "Medium",
    "question": "Which is a common scanning methodology sequence?",
    "options": [
      "Discover live hosts -> Scan ports -> Identify services/OS -> Map vulnerabilities",
      "Exploit -> Scan -> Report -> Recon",
      "Install backdoor -> Scan -> Reboot",
      "Only sniff traffic"
    ],
    "correctIndex": 0,
    "explanation": "A typical methodology is host discovery, port scanning, service/OS detection, and vulnerability mapping before exploitation."
  },
  {
    "id": 12,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "IPv6 Scan",
    "difficulty": "Medium",
    "question": "Which Nmap flag is required to scan an IPv6 target?",
    "options": [
      "-4",
      "-6",
      "-s6",
      "-Pn6"
    ],
    "correctIndex": 1,
    "explanation": "Nmap uses -6 for IPv6 scanning. Many environments are dual-stack, so IPv6 paths must also be assessed."
  },
  {
    "id": 13,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Filtered Port",
    "difficulty": "Easy",
    "question": "A port reported as \"filtered\" by Nmap usually means:",
    "options": [
      "Service is running normally",
      "A firewall/filter is preventing Nmap from determining the port state",
      "The port is definitely closed",
      "The host is offline"
    ],
    "correctIndex": 1,
    "explanation": "Filtered indicates probes are being dropped or blocked by a firewall/IDS/filter, so Nmap cannot confirm open or closed."
  },
  {
    "id": 14,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Aggressive Scan",
    "difficulty": "Medium",
    "question": "Which Nmap option enables aggressive scan features (OS detection, version detection, scripts, traceroute)?",
    "options": [
      "-A",
      "-sU",
      "-sn",
      "-T0"
    ],
    "correctIndex": 0,
    "explanation": "-A enables aggressive options including OS detection, version detection, default NSE scripts, and traceroute."
  },
  {
    "id": 15,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "TCP Connect Scan",
    "difficulty": "Easy",
    "question": "Which scan completes the full TCP three-way handshake and is easily logged?",
    "options": [
      "-sS",
      "-sT",
      "-sF",
      "-sN"
    ],
    "correctIndex": 1,
    "explanation": "TCP Connect (-sT) completes the full handshake using the OS connect() call. It is reliable but noisy."
  },
  {
    "id": 16,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "UDP Scan",
    "difficulty": "Medium",
    "question": "Why is UDP scanning often slower than TCP scanning?",
    "options": [
      "UDP is encrypted",
      "UDP is connectionless and often provides no response for open/filtered ports",
      "UDP works only on LAN",
      "Nmap cannot scan UDP"
    ],
    "correctIndex": 1,
    "explanation": "UDP lacks a handshake. Open/filtered ports may stay silent, forcing retries and timeouts, which slows scans."
  },
  {
    "id": 17,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "Xmas Scan",
    "difficulty": "Medium",
    "question": "Which TCP flags are set in an Xmas scan (-sX)?",
    "options": [
      "SYN only",
      "FIN, PSH, URG",
      "SYN and ACK",
      "RST and FIN"
    ],
    "correctIndex": 1,
    "explanation": "Xmas scan sets FIN, PSH, and URG flags. Closed ports typically respond with RST on RFC-compliant stacks."
  },
  {
    "id": 18,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "Null Scan",
    "difficulty": "Medium",
    "question": "A Null scan (-sN) is characterized by:",
    "options": [
      "All flags set",
      "No TCP flags set",
      "Only SYN flag set",
      "SYN and FIN set"
    ],
    "correctIndex": 1,
    "explanation": "Null scan sends packets with no flags. Closed ports respond with RST; open|filtered ports often give no response."
  },
  {
    "id": 19,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "FIN Scan",
    "difficulty": "Easy",
    "question": "In a FIN scan (-sF), a closed port usually responds with:",
    "options": [
      "No response",
      "SYN-ACK",
      "RST",
      "ICMP echo reply"
    ],
    "correctIndex": 2,
    "explanation": "A FIN packet to a closed port typically elicits an RST response on compliant systems."
  },
  {
    "id": 20,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "ACK Scan Purpose",
    "difficulty": "Medium",
    "question": "What is the main use of an ACK scan (-sA)?",
    "options": [
      "Determine open services",
      "Map firewall filtering rules (filtered vs unfiltered)",
      "Crack passwords",
      "Detect malware"
    ],
    "correctIndex": 1,
    "explanation": "ACK scans help determine firewall rules and whether ports are filtered/unfiltered, not whether they are open."
  },
  {
    "id": 21,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "IDLE Scan",
    "difficulty": "Hard",
    "question": "Which scan uses a zombie host’s IP ID behavior for stealth scanning?",
    "options": [
      "-sS",
      "-sI",
      "-sT",
      "-sU"
    ],
    "correctIndex": 1,
    "explanation": "IDLE scan (-sI) uses a zombie host to infer target port states. The target sees packets from the zombie, not the attacker."
  },
  {
    "id": 22,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "Ping Sweep",
    "difficulty": "Easy",
    "question": "What is a ping sweep used for?",
    "options": [
      "Identify live hosts in a range",
      "Inject SQL payloads",
      "Crack hashes",
      "Deface websites"
    ],
    "correctIndex": 0,
    "explanation": "Ping sweeps identify which hosts are up in a subnet before deeper scanning."
  },
  {
    "id": 23,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "SCTP INIT Scan",
    "difficulty": "Hard",
    "question": "Which Nmap scan targets SCTP services using an INIT chunk?",
    "options": [
      "-sY",
      "-sZ",
      "-sX",
      "-sO"
    ],
    "correctIndex": 0,
    "explanation": "SCTP INIT scan (-sY) is the SCTP equivalent conceptually to a SYN scan and is used to find SCTP services."
  },
  {
    "id": 24,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "List Scan",
    "difficulty": "Easy",
    "question": "What does Nmap -sL do?",
    "options": [
      "Scans all UDP ports",
      "Lists targets (often with DNS resolution) without probing target ports",
      "Runs default scripts",
      "Performs OS detection"
    ],
    "correctIndex": 1,
    "explanation": "List scan (-sL) enumerates targets and performs name resolution without actively scanning the hosts’ ports."
  },
  {
    "id": 25,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "Version Detection",
    "difficulty": "Easy",
    "question": "Which option is used for service/version detection?",
    "options": [
      "-sV",
      "-sL",
      "-sn",
      "-PR"
    ],
    "correctIndex": 0,
    "explanation": "-sV probes services to determine product and version details."
  },
  {
    "id": 26,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "SYN Scan Response",
    "difficulty": "Medium",
    "question": "After receiving SYN-ACK from an open port during a SYN scan, Nmap typically sends:",
    "options": [
      "ACK",
      "RST",
      "FIN",
      "PSH"
    ],
    "correctIndex": 1,
    "explanation": "Nmap sends RST to avoid completing the handshake, keeping the scan half-open."
  },
  {
    "id": 27,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "Enumeration Goal",
    "difficulty": "Easy",
    "question": "What is the main goal of enumeration?",
    "options": [
      "Extract detailed info like users, shares, services, and policies",
      "Physically break into a server room",
      "Defragment disks",
      "Install patches"
    ],
    "correctIndex": 0,
    "explanation": "Enumeration actively extracts detailed information (users, groups, shares, services, policies) from targets after scanning."
  },
  {
    "id": 28,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "NetBIOS Name Service",
    "difficulty": "Easy",
    "question": "NetBIOS Name Service commonly uses which port?",
    "options": [
      "UDP 137",
      "TCP 443",
      "UDP 161",
      "TCP 25"
    ],
    "correctIndex": 0,
    "explanation": "NetBIOS Name Service uses UDP 137. TCP 139 is NetBIOS session and TCP 445 is SMB over TCP."
  },
  {
    "id": 29,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "SMB Port",
    "difficulty": "Easy",
    "question": "Modern SMB over TCP commonly uses which port?",
    "options": [
      "21",
      "139",
      "445",
      "389"
    ],
    "correctIndex": 2,
    "explanation": "SMB (Microsoft-DS) commonly runs on TCP 445 on modern Windows systems."
  },
  {
    "id": 30,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "SNMP Port",
    "difficulty": "Easy",
    "question": "SNMP agents typically listen on which port?",
    "options": [
      "UDP 161",
      "TCP 110",
      "UDP 514",
      "TCP 23"
    ],
    "correctIndex": 0,
    "explanation": "SNMP uses UDP 161 for agent queries and UDP 162 for traps."
  },
  {
    "id": 31,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "Default SNMP Community",
    "difficulty": "Easy",
    "question": "Which is a common default read-only SNMP community string?",
    "options": [
      "public",
      "administrator",
      "letmein",
      "root"
    ],
    "correctIndex": 0,
    "explanation": "The default SNMP read-only community string is often \"public\". Leaving it unchanged can expose device information."
  },
  {
    "id": 32,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "LDAP Port",
    "difficulty": "Medium",
    "question": "Default LDAP (non-SSL) runs on which port?",
    "options": [
      "389",
      "636",
      "443",
      "1433"
    ],
    "correctIndex": 0,
    "explanation": "LDAP uses TCP 389 by default. LDAPS uses TCP 636."
  },
  {
    "id": 33,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "NTP Tool",
    "difficulty": "Medium",
    "question": "Which tool is commonly used to query NTP servers for peers/variables?",
    "options": [
      "ntpq",
      "sqlmap",
      "nikto",
      "hydra"
    ],
    "correctIndex": 0,
    "explanation": "ntpq queries NTP daemons (e.g., ntpq -p) and can reveal useful enumeration details."
  },
  {
    "id": 34,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "SMTP User Enumeration",
    "difficulty": "Medium",
    "question": "Which SMTP commands can be abused to enumerate users if enabled?",
    "options": [
      "VRFY and EXPN",
      "HELO and QUIT only",
      "RSET and NOOP only",
      "STARTTLS only"
    ],
    "correctIndex": 0,
    "explanation": "VRFY verifies usernames and EXPN expands mailing lists; if enabled they can disclose valid accounts."
  },
  {
    "id": 35,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "DNS Zone Transfer",
    "difficulty": "Hard",
    "question": "A misconfigured AXFR DNS zone transfer can allow an attacker to:",
    "options": [
      "Download the full DNS zone with host records",
      "Encrypt DNS queries",
      "Patch DNS servers",
      "Block port 53"
    ],
    "correctIndex": 0,
    "explanation": "AXFR zone transfers replicate DNS records. If unrestricted, attackers can map internal/external hostnames and IPs."
  },
  {
    "id": 36,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "DNS Port",
    "difficulty": "Easy",
    "question": "DNS primarily uses which port?",
    "options": [
      "53",
      "80",
      "123",
      "161"
    ],
    "correctIndex": 0,
    "explanation": "DNS uses port 53 (UDP for most queries, TCP for zone transfers/large responses)."
  },
  {
    "id": 37,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "RPC Tool",
    "difficulty": "Medium",
    "question": "Which tool lists RPC services registered on a target?",
    "options": [
      "rpcinfo",
      "aircrack-ng",
      "john",
      "hashcat"
    ],
    "correctIndex": 0,
    "explanation": "rpcinfo queries rpcbind/portmapper to enumerate registered RPC services and their ports."
  },
  {
    "id": 38,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "Null Session",
    "difficulty": "Hard",
    "question": "An SMB null session is:",
    "options": [
      "An anonymous SMB connection that may expose shares/users on misconfigured systems",
      "A Kerberos-encrypted session",
      "A VPN tunnel",
      "A blocked SMB request"
    ],
    "correctIndex": 0,
    "explanation": "Null sessions use empty credentials to connect anonymously; misconfigured systems may leak enumeration data."
  },
  {
    "id": 39,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "Enumeration Defense",
    "difficulty": "Easy",
    "question": "Which is the best defense against service enumeration?",
    "options": [
      "Disable unused services and restrict access with authentication/firewalls",
      "Keep default community strings",
      "Allow anonymous binds",
      "Expose management interfaces publicly"
    ],
    "correctIndex": 0,
    "explanation": "Reducing exposed services, enforcing authentication, and applying ACLs/firewalls limits enumeration opportunities."
  },
  {
    "id": 40,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "NetBIOS Session Port",
    "difficulty": "Easy",
    "question": "NetBIOS Session Service uses which TCP port?",
    "options": [
      "137",
      "138",
      "139",
      "445"
    ],
    "correctIndex": 2,
    "explanation": "NetBIOS Session Service uses TCP 139; UDP 137/138 are name/datagram services."
  },
  {
    "id": 41,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "NFS Port",
    "difficulty": "Medium",
    "question": "NFS is commonly associated with which port?",
    "options": [
      "2049",
      "3306",
      "3389",
      "5900"
    ],
    "correctIndex": 0,
    "explanation": "NFS commonly uses port 2049. Exposed NFS exports can leak sensitive files if improperly secured."
  },
  {
    "id": 42,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "enum4linux",
    "difficulty": "Medium",
    "question": "enum4linux is mainly used to enumerate:",
    "options": [
      "Windows/Samba SMB information",
      "Wireless handshakes",
      "SQL databases",
      "VoIP calls"
    ],
    "correctIndex": 0,
    "explanation": "enum4linux extracts users, shares, groups, and policy info from Windows/Samba hosts via SMB/RPC."
  },
  {
    "id": 43,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "snmpwalk",
    "difficulty": "Easy",
    "question": "snmpwalk is used to:",
    "options": [
      "Retrieve MIB information from SNMP devices",
      "Brute-force SSH passwords",
      "Capture WPA handshakes",
      "Scan web app XSS"
    ],
    "correctIndex": 0,
    "explanation": "snmpwalk walks the SNMP MIB tree and can reveal configuration details when community strings are weak or default."
  },
  {
    "id": 44,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "LDAP Use",
    "difficulty": "Medium",
    "question": "What information can LDAP enumeration commonly reveal?",
    "options": [
      "Users, groups, and directory structure",
      "Wi-Fi pre-shared keys only",
      "BIOS passwords",
      "Disk SMART status only"
    ],
    "correctIndex": 0,
    "explanation": "LDAP directories often store users, groups, OUs, and attributes that are valuable for mapping an organization."
  },
  {
    "id": 45,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Definition",
    "difficulty": "Easy",
    "question": "Social engineering is best described as:",
    "options": [
      "Manipulating people to reveal confidential info or perform unsafe actions",
      "Scanning ports with Nmap",
      "Encrypting databases",
      "Configuring firewalls"
    ],
    "correctIndex": 0,
    "explanation": "Social engineering exploits human psychology (trust, fear, urgency) rather than technical flaws."
  },
  {
    "id": 46,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Phishing",
    "difficulty": "Easy",
    "question": "Which attack uses fraudulent emails/messages that appear legitimate to steal credentials?",
    "options": [
      "Phishing",
      "ARP poisoning",
      "SQL injection",
      "Port scanning"
    ],
    "correctIndex": 0,
    "explanation": "Phishing uses fake but convincing messages to lure victims into clicking malicious links or entering credentials."
  },
  {
    "id": 47,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Spear Phishing",
    "difficulty": "Medium",
    "question": "Spear phishing differs from phishing because it is:",
    "options": [
      "Highly targeted and personalized to a specific person/org",
      "Only sent by SMS",
      "Always harmless",
      "Used only on Wi-Fi"
    ],
    "correctIndex": 0,
    "explanation": "Spear phishing uses personalized details about the target, making it more convincing than mass phishing."
  },
  {
    "id": 48,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Vishing",
    "difficulty": "Easy",
    "question": "Vishing is social engineering performed via:",
    "options": [
      "Voice/phone calls",
      "USB drives only",
      "Firewall rules",
      "Source code"
    ],
    "correctIndex": 0,
    "explanation": "Vishing (voice phishing) uses phone/VoIP calls to trick victims into revealing sensitive information."
  },
  {
    "id": 49,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Smishing",
    "difficulty": "Easy",
    "question": "Smishing is delivered through:",
    "options": [
      "SMS/text messages",
      "Router consoles",
      "Nmap scans",
      "BIOS updates"
    ],
    "correctIndex": 0,
    "explanation": "Smishing uses SMS messages with malicious links or lures to steal data or install malware."
  },
  {
    "id": 50,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Pretexting",
    "difficulty": "Medium",
    "question": "Pretexting involves:",
    "options": [
      "Creating a fabricated scenario/identity to gain trust and extract information",
      "Patching systems",
      "Running vulnerability scans",
      "Encrypting disks"
    ],
    "correctIndex": 0,
    "explanation": "Pretexting uses a believable story (IT support, bank officer, auditor) to justify requests for sensitive info."
  },
  {
    "id": 51,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Tailgating",
    "difficulty": "Easy",
    "question": "Tailgating/piggybacking is:",
    "options": [
      "Entering a restricted area by following an authorized person",
      "Sending phishing emails",
      "Cracking passwords",
      "Sniffing packets"
    ],
    "correctIndex": 0,
    "explanation": "Tailgating is a physical social-engineering technique that bypasses access controls by following someone authorized."
  },
  {
    "id": 52,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Baiting",
    "difficulty": "Medium",
    "question": "Which is an example of baiting?",
    "options": [
      "Leaving a malware-infected USB labeled \"Salary Details\" for a victim to plug in",
      "Applying OS patches",
      "Using HTTPS",
      "Configuring MFA"
    ],
    "correctIndex": 0,
    "explanation": "Baiting tempts victims with an enticing item (USB, free download) that delivers malware or steals data."
  },
  {
    "id": 53,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Quid Pro Quo",
    "difficulty": "Medium",
    "question": "A quid pro quo attack involves:",
    "options": [
      "Offering a fake benefit/service in exchange for information or access",
      "Only DDoS attacks",
      "Scanning ports",
      "Brute forcing hashes"
    ],
    "correctIndex": 0,
    "explanation": "The attacker offers something desirable (like fake tech support) in exchange for credentials or actions."
  },
  {
    "id": 54,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Impersonation",
    "difficulty": "Easy",
    "question": "Impersonation in social engineering means:",
    "options": [
      "Pretending to be a trusted person to deceive the target",
      "Using a VPN",
      "Updating software",
      "Scanning a network"
    ],
    "correctIndex": 0,
    "explanation": "Attackers impersonate trusted roles (IT, executive, vendor) to make victims comply with malicious requests."
  },
  {
    "id": 55,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Dumpster Diving",
    "difficulty": "Easy",
    "question": "Dumpster diving is used to:",
    "options": [
      "Recover sensitive info from discarded documents/media",
      "Hack Wi-Fi wirelessly",
      "Exploit SQL databases",
      "Crash web servers"
    ],
    "correctIndex": 0,
    "explanation": "Discarded papers, printouts, and media can leak sensitive information useful for further attacks."
  },
  {
    "id": 56,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Shoulder Surfing",
    "difficulty": "Easy",
    "question": "Shoulder surfing is:",
    "options": [
      "Observing someoneâ€™s screen/keyboard to steal PINs or passwords",
      "Monitoring bandwidth",
      "Patching servers",
      "Using a port scanner"
    ],
    "correctIndex": 0,
    "explanation": "Shoulder surfing is a simple physical observation attack; privacy screens and awareness reduce risk."
  },
  {
    "id": 57,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Countermeasure",
    "difficulty": "Easy",
    "question": "The MOST effective defense against social engineering is:",
    "options": [
      "Security awareness training and verification procedures",
      "Disabling all computers",
      "Using HTTP only",
      "Removing door locks"
    ],
    "correctIndex": 0,
    "explanation": "People-focused controls (training, simulations, verification callbacks, reporting culture) are the strongest defense."
  },
  {
    "id": 58,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "DoS Goal",
    "difficulty": "Easy",
    "question": "What is the primary goal of a DoS attack?",
    "options": [
      "Make a service/system unavailable to legitimate users",
      "Steal passwords quietly",
      "Patch vulnerabilities",
      "Encrypt traffic"
    ],
    "correctIndex": 0,
    "explanation": "Denial-of-Service attacks target availability by exhausting bandwidth, CPU, memory, or connection resources."
  },
  {
    "id": 59,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "DoS vs DDoS",
    "difficulty": "Easy",
    "question": "What makes a DDoS attack different from a DoS attack?",
    "options": [
      "It uses many distributed sources (often a botnet) to attack the target",
      "It only targets printers",
      "It is always legal",
      "It steals data only"
    ],
    "correctIndex": 0,
    "explanation": "DDoS uses multiple distributed systems, making it larger and harder to block than a single-source DoS."
  },
  {
    "id": 60,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "SYN Flood",
    "difficulty": "Medium",
    "question": "A SYN flood works by:",
    "options": [
      "Sending many SYN packets without completing the handshake, exhausting half-open connections",
      "Sending phishing emails",
      "Cracking hashes",
      "Poisoning DNS"
    ],
    "correctIndex": 0,
    "explanation": "SYN floods fill the targetâ€™s connection queue with half-open TCP sessions, denying service to legitimate users."
  },
  {
    "id": 61,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "Smurf Attack",
    "difficulty": "Medium",
    "question": "A Smurf attack is:",
    "options": [
      "An ICMP reflection/amplification attack using spoofed victim IP and broadcast",
      "A web app SQL attack",
      "A password guessing attack",
      "A Wi-Fi deauth attack"
    ],
    "correctIndex": 0,
    "explanation": "Smurf spoofs the victimâ€™s IP in ICMP echo requests sent to a broadcast address, causing many replies to flood the victim."
  },
  {
    "id": 62,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "Ping of Death",
    "difficulty": "Medium",
    "question": "Ping of Death historically involved:",
    "options": [
      "Oversized/malformed ICMP packets that crashed vulnerable systems",
      "Slow legitimate pings",
      "ARP poisoning",
      "SSH brute force"
    ],
    "correctIndex": 0,
    "explanation": "Oversized or malformed ping packets could cause buffer issues and crashes on vulnerable systems."
  },
  {
    "id": 63,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "UDP Flood",
    "difficulty": "Easy",
    "question": "A UDP flood aims to:",
    "options": [
      "Overwhelm a target with large volumes of UDP packets to random ports",
      "Steal database rows",
      "Deface a website",
      "Crack WPA2"
    ],
    "correctIndex": 0,
    "explanation": "UDP floods consume bandwidth and processing resources; targets may also generate ICMP unreachable responses."
  },
  {
    "id": 64,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "Botnet",
    "difficulty": "Easy",
    "question": "Why are botnets used for DDoS?",
    "options": [
      "They provide many distributed attack sources and massive traffic volume",
      "They secure servers",
      "They reduce latency",
      "They patch vulnerabilities"
    ],
    "correctIndex": 0,
    "explanation": "Botnets aggregate many compromised devices, enabling large-scale distributed attacks that are hard to mitigate."
  },
  {
    "id": 65,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "Amplification Attack",
    "difficulty": "Hard",
    "question": "A DDoS amplification attack works by:",
    "options": [
      "Sending small spoofed requests that trigger much larger responses toward the victim",
      "Amplifying Wi-Fi signal",
      "Increasing CPU clock speed",
      "Compressing logs"
    ],
    "correctIndex": 0,
    "explanation": "Amplification abuses protocols with large response-to-request ratios (DNS, NTP, SSDP) and IP spoofing to reflect traffic at the victim."
  },
  {
    "id": 66,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "Slowloris",
    "difficulty": "Hard",
    "question": "Slowloris is:",
    "options": [
      "A low-and-slow HTTP DoS that keeps many partial connections open to exhaust server resources",
      "A UDP amplification tool",
      "A ransomware variant",
      "A port scanner"
    ],
    "correctIndex": 0,
    "explanation": "Slowloris sends partial HTTP requests slowly, holding connections open and exhausting web server connection limits."
  },
  {
    "id": 67,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "DDoS Mitigation",
    "difficulty": "Medium",
    "question": "Which is an effective DDoS mitigation?",
    "options": [
      "Rate limiting, traffic scrubbing/CDN, filtering, and redundant infrastructure",
      "Using one unprotected server",
      "Disabling logs",
      "Turning off firewall rules"
    ],
    "correctIndex": 0,
    "explanation": "Layered defenses (rate limiting, ACLs, CDN/WAF/scrubbing, anycast, redundancy) help absorb or filter attack traffic."
  },
  {
    "id": 68,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "Layer 7 DDoS",
    "difficulty": "Medium",
    "question": "An application-layer (L7) DDoS attack typically:",
    "options": [
      "Targets expensive application requests (HTTP GET/POST) to exhaust server resources",
      "Cuts physical cables",
      "Attacks only DNS root",
      "Changes monitor resolution"
    ],
    "correctIndex": 0,
    "explanation": "L7 attacks mimic legitimate requests but hit resource-intensive endpoints, exhausting app/server resources."
  },
  {
    "id": 69,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "hping3",
    "difficulty": "Medium",
    "question": "hping3 can be used to:",
    "options": [
      "Craft custom packets and generate test floods/scans in authorized assessments",
      "Design websites",
      "Manage SQL tables",
      "Encrypt emails"
    ],
    "correctIndex": 0,
    "explanation": "hping3 is a packet crafting tool useful for firewall testing, scanning, and simulating flood traffic in controlled tests."
  },
  {
    "id": 70,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Definition",
    "difficulty": "Easy",
    "question": "Session hijacking is:",
    "options": [
      "Taking over a valid authenticated session by stealing/predicting a session token",
      "Scanning ports",
      "Installing patches",
      "Creating backups"
    ],
    "correctIndex": 0,
    "explanation": "Session hijacking lets an attacker impersonate a logged-in user by taking over their session ID/token."
  },
  {
    "id": 71,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Session ID Purpose",
    "difficulty": "Easy",
    "question": "A session ID is used to:",
    "options": [
      "Uniquely identify and maintain a userâ€™s authenticated session",
      "Store website images",
      "Encrypt hard drives",
      "Assign MAC addresses"
    ],
    "correctIndex": 0,
    "explanation": "Web apps use session IDs to track authenticated state across HTTP requests."
  },
  {
    "id": 72,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Common Method",
    "difficulty": "Medium",
    "question": "Which method can lead to session hijacking?",
    "options": [
      "XSS-based cookie theft or sniffing unsecured session tokens",
      "Disk defragmentation",
      "Using HTTPS everywhere",
      "Rotating session IDs"
    ],
    "correctIndex": 0,
    "explanation": "Stealing session cookies via XSS, sniffing plaintext traffic, fixation, or malware can enable session hijacking."
  },
  {
    "id": 73,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Session Fixation",
    "difficulty": "Hard",
    "question": "Session fixation occurs when:",
    "options": [
      "An attacker forces a victim to use a known session ID, then takes over after login",
      "The server patches session bugs",
      "A user logs out properly",
      "TLS is enabled"
    ],
    "correctIndex": 0,
    "explanation": "In fixation, the attacker sets/knows the session ID before authentication and reuses it after the victim logs in."
  },
  {
    "id": 74,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "XSS Cookie Theft",
    "difficulty": "Medium",
    "question": "How can XSS enable session hijacking?",
    "options": [
      "Injected script can steal cookies (e.g., document.cookie) and send them to attacker",
      "It patches browser bugs",
      "It enables HttpOnly automatically",
      "It blocks JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "If XSS exists and cookies are not protected (e.g., missing HttpOnly), scripts can exfiltrate session cookies."
  },
  {
    "id": 75,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "HttpOnly Flag",
    "difficulty": "Medium",
    "question": "The HttpOnly cookie flag helps by:",
    "options": [
      "Preventing JavaScript from accessing the cookie",
      "Forcing cookie use over HTTP only",
      "Making cookie permanent",
      "Disabling TLS"
    ],
    "correctIndex": 0,
    "explanation": "HttpOnly blocks client-side script access to cookies, reducing XSS-based cookie theft impact."
  },
  {
    "id": 76,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Secure Flag",
    "difficulty": "Medium",
    "question": "The Secure cookie flag ensures:",
    "options": [
      "Cookie is sent only over HTTPS connections",
      "Cookie is accessible by all scripts",
      "Cookie never expires",
      "Cookie works on all domains"
    ],
    "correctIndex": 0,
    "explanation": "Secure prevents cookies from being sent over unencrypted HTTP, protecting them from sniffing."
  },
  {
    "id": 77,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Session Replay",
    "difficulty": "Medium",
    "question": "A session replay attack is:",
    "options": [
      "Capturing and reusing a valid session token/request to impersonate a user",
      "Deleting logs",
      "Changing DNS records",
      "Scanning open ports"
    ],
    "correctIndex": 0,
    "explanation": "Replay reuses captured valid tokens/requests. TLS, nonces/timestamps, and token rotation help prevent it."
  },
  {
    "id": 78,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "SameSite Cookie",
    "difficulty": "Hard",
    "question": "The SameSite cookie attribute primarily helps mitigate:",
    "options": [
      "CSRF and some cross-site request abuses",
      "SQL injection",
      "Buffer overflow",
      "Ransomware"
    ],
    "correctIndex": 0,
    "explanation": "SameSite controls when cookies are sent on cross-site requests, reducing CSRF risk."
  },
  {
    "id": 79,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Countermeasure",
    "difficulty": "Easy",
    "question": "Which is a good session hijacking defense?",
    "options": [
      "HTTPS + Secure/HttpOnly cookies + session timeout/rotation + MFA",
      "Predictable session IDs over HTTP",
      "Long sessions without logout",
      "Putting session IDs in URLs"
    ],
    "correctIndex": 0,
    "explanation": "Strong session management uses HTTPS, random IDs, secure cookie flags, short timeouts, rotation on login, and re-authentication."
  },
  {
    "id": 80,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Man-in-the-Browser",
    "difficulty": "Hard",
    "question": "A Man-in-the-Browser (MitB) attack is dangerous because it:",
    "options": [
      "Runs inside the browser and can tamper with transactions before/after encryption",
      "Only works on offline PCs",
      "Requires no malware",
      "Is blocked by HTTPS alone completely"
    ],
    "correctIndex": 0,
    "explanation": "MitB malware hooks the browser to intercept/alter data in real time, bypassing the protection HTTPS provides on the wire."
  },
  {
    "id": 81,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "IPsec Benefit",
    "difficulty": "Medium",
    "question": "IPsec helps against session hijacking by:",
    "options": [
      "Providing packet encryption and authentication at network layer",
      "Making cookies public",
      "Disabling authentication",
      "Using predictable IDs"
    ],
    "correctIndex": 0,
    "explanation": "IPsec protects confidentiality and integrity of IP packets, making sniffing/tampering much harder."
  },
  {
    "id": 82,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Web Server Role",
    "difficulty": "Easy",
    "question": "The primary role of a web server is to:",
    "options": [
      "Host and serve web content over HTTP/HTTPS",
      "Store only backups",
      "Scan for viruses",
      "Act as a router"
    ],
    "correctIndex": 0,
    "explanation": "Web servers like Apache/Nginx/IIS handle HTTP(S) requests and serve web content/APIs."
  },
  {
    "id": 83,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Directory Traversal",
    "difficulty": "Medium",
    "question": "Directory traversal allows attackers to:",
    "options": [
      "Access files outside the web root using paths like ../",
      "Improve website SEO",
      "Enable caching",
      "Renew SSL certificates"
    ],
    "correctIndex": 0,
    "explanation": "Improper path validation can let attackers read sensitive files outside intended directories."
  },
  {
    "id": 84,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Misconfiguration",
    "difficulty": "Easy",
    "question": "Which is a dangerous web server misconfiguration?",
    "options": [
      "Directory listing enabled and default files left in place",
      "Least privilege service account",
      "Regular patching",
      "Disabling unused modules"
    ],
    "correctIndex": 0,
    "explanation": "Directory listing, default creds/files, verbose errors, and unnecessary services expose sensitive info."
  },
  {
    "id": 85,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Web Defacement",
    "difficulty": "Easy",
    "question": "Website defacement is:",
    "options": [
      "Unauthorized modification of a websiteâ€™s appearance/content",
      "A normal admin update",
      "DNS caching",
      "Log rotation"
    ],
    "correctIndex": 0,
    "explanation": "Defacement indicates compromise and often results from weak credentials, vulnerable CMS/plugins, or server flaws."
  },
  {
    "id": 86,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "HTTP 404",
    "difficulty": "Easy",
    "question": "HTTP status code 404 means:",
    "options": [
      "Not Found",
      "OK",
      "Moved Permanently",
      "Internal Server Error"
    ],
    "correctIndex": 0,
    "explanation": "404 indicates the requested resource could not be found on the server."
  },
  {
    "id": 87,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Dangerous HTTP Methods",
    "difficulty": "Medium",
    "question": "Why should unnecessary HTTP methods like PUT/DELETE be disabled if not needed?",
    "options": [
      "They may allow uploading/modifying/deleting resources",
      "They improve page speed",
      "They are required for CSS",
      "They enable TLS"
    ],
    "correctIndex": 0,
    "explanation": "Unused risky methods increase attack surface and can enable unauthorized file manipulation if misconfigured."
  },
  {
    "id": 88,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Hardening",
    "difficulty": "Medium",
    "question": "Which action helps harden a web server?",
    "options": [
      "Disable unused modules, patch regularly, and use least privilege",
      "Run as root with defaults",
      "Enable directory browsing everywhere",
      "Keep sample apps installed"
    ],
    "correctIndex": 0,
    "explanation": "Hardening includes patching, minimal services/modules, least privilege, secure configs, and monitoring."
  },
  {
    "id": 89,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "robots.txt Risk",
    "difficulty": "Easy",
    "question": "Why can robots.txt be useful to attackers?",
    "options": [
      "It may reveal sensitive paths admins asked not to index",
      "It stores passwords",
      "It blocks hackers",
      "It encrypts traffic"
    ],
    "correctIndex": 0,
    "explanation": "robots.txt is public and can hint at hidden/admin directories. It is not access control."
  },
  {
    "id": 90,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Log Importance",
    "difficulty": "Medium",
    "question": "Web server logs are important because they:",
    "options": [
      "Help detect and investigate suspicious requests and attacks",
      "Replace backups",
      "Increase bandwidth",
      "Encrypt passwords"
    ],
    "correctIndex": 0,
    "explanation": "Access/error logs support monitoring, detection, incident response, and forensics."
  },
  {
    "id": 91,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Web Cache Poisoning",
    "difficulty": "Hard",
    "question": "Web cache poisoning involves:",
    "options": [
      "Storing a malicious response in cache so it is served to other users",
      "Clearing browser cache",
      "Upgrading server RAM",
      "Blocking port 443"
    ],
    "correctIndex": 0,
    "explanation": "Cache poisoning makes a cache serve attacker-controlled content to many users, amplifying impact."
  },
  {
    "id": 92,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "SSI Injection",
    "difficulty": "Hard",
    "question": "Server-Side Includes (SSI) injection can allow:",
    "options": [
      "Execution of injected directives/commands if input is unsafely included in SSI-parsed pages",
      "Faster TLS handshakes",
      "Automatic patching",
      "DNS resolution"
    ],
    "correctIndex": 0,
    "explanation": "If user input is placed into SSI-parsed content without sanitization, attackers may execute directives or commands."
  },
  {
    "id": 93,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Virtual Hosting",
    "difficulty": "Medium",
    "question": "A risk of poorly configured virtual hosting is:",
    "options": [
      "One compromised/vulnerable vhost can affect others on same server due to weak isolation",
      "Faster DNS",
      "Automatic encryption",
      "No shared resources"
    ],
    "correctIndex": 0,
    "explanation": "Shared environments need strict isolation; misconfiguration can lead to cross-site access or broader compromise."
  },
  {
    "id": 94,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "Web App Attack Surface",
    "difficulty": "Easy",
    "question": "Which is a common web application attack?",
    "options": [
      "SQL Injection",
      "Disk defragmentation",
      "VLAN pruning",
      "ARP inspection"
    ],
    "correctIndex": 0,
    "explanation": "Web apps are commonly attacked via SQLi, XSS, CSRF, broken auth, file upload flaws, and insecure configs."
  },
  {
    "id": 95,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "SQL Injection",
    "difficulty": "Easy",
    "question": "SQL Injection occurs when:",
    "options": [
      "Untrusted input is concatenated into SQL queries allowing query manipulation",
      "A server runs out of RAM",
      "TLS certificate expires",
      "DNS cache is cleared"
    ],
    "correctIndex": 0,
    "explanation": "SQLi happens when input is not safely handled (parameterized queries/validation), letting attackers alter database queries."
  },
  {
    "id": 96,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "XSS",
    "difficulty": "Easy",
    "question": "Cross-Site Scripting (XSS) allows an attacker to:",
    "options": [
      "Execute malicious scripts in a victimâ€™s browser in the context of a trusted site",
      "Run SQL on the database directly",
      "Change router firmware",
      "Crash the kernel"
    ],
    "correctIndex": 0,
    "explanation": "XSS injects client-side scripts into pages viewed by other users, enabling session theft, defacement, or phishing."
  },
  {
    "id": 97,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "Stored vs Reflected XSS",
    "difficulty": "Medium",
    "question": "What is the difference between stored and reflected XSS?",
    "options": [
      "Stored XSS is saved on the server and served to users; reflected XSS is immediately reflected in a response",
      "Stored XSS only works offline",
      "Reflected XSS requires database storage always",
      "They are identical"
    ],
    "correctIndex": 0,
    "explanation": "Stored (persistent) XSS is saved (e.g., in DB/comments) and affects many users; reflected is in the immediate response (often via URL)."
  },
  {
    "id": 98,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "CSRF",
    "difficulty": "Medium",
    "question": "A CSRF attack tricks a victim into:",
    "options": [
      "Submitting an unwanted authenticated request to a web app where they are logged in",
      "Downloading a larger image",
      "Changing their screen resolution",
      "Using a stronger password"
    ],
    "correctIndex": 0,
    "explanation": "CSRF abuses the victimâ€™s authenticated browser session to perform unintended actions. Anti-CSRF tokens and SameSite cookies help mitigate."
  },
  {
    "id": 99,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "IDOR",
    "difficulty": "Medium",
    "question": "Insecure Direct Object Reference (IDOR) occurs when:",
    "options": [
      "An app exposes internal object IDs without proper authorization checks",
      "A server uses HTTPS",
      "A database is indexed",
      "A page loads slowly"
    ],
    "correctIndex": 0,
    "explanation": "IDOR lets attackers access/modify other usersâ€™ objects by changing IDs (e.g., /invoice/1002) when authorization is missing."
  },
  {
    "id": 100,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "File Upload Vulnerability",
    "difficulty": "Medium",
    "question": "Why is unrestricted file upload dangerous?",
    "options": [
      "Attackers may upload web shells/malware and execute them on the server",
      "It improves website speed",
      "It enables HTTPS",
      "It compresses images"
    ],
    "correctIndex": 0,
    "explanation": "If uploads are not validated (type, content, name, storage location), attackers can upload executable scripts or malicious files."
  },
  {
    "id": 101,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "Directory Browsing",
    "difficulty": "Easy",
    "question": "Enabling directory browsing on a web app/server can:",
    "options": [
      "Expose files and structure to attackers",
      "Prevent SQL injection",
      "Speed up TLS",
      "Block brute force"
    ],
    "correctIndex": 0,
    "explanation": "Directory listing reveals files/folders that may contain backups, configs, or sensitive resources."
  },
  {
    "id": 102,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "Security Misconfiguration",
    "difficulty": "Easy",
    "question": "Which is a web application security misconfiguration?",
    "options": [
      "Default credentials and verbose error messages in production",
      "Parameterized queries",
      "MFA enabled",
      "Input validation"
    ],
    "correctIndex": 0,
    "explanation": "Default creds, verbose errors, open cloud storage, and unpatched components are common misconfigurations."
  },
  {
    "id": 103,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "Broken Authentication",
    "difficulty": "Medium",
    "question": "Which issue is an example of broken authentication?",
    "options": [
      "Allowing weak passwords and no MFA with predictable sessions",
      "Using rate limiting on login",
      "Using secure password hashing",
      "Expiring sessions on logout"
    ],
    "correctIndex": 0,
    "explanation": "Broken auth includes weak credential policies, session flaws, missing MFA, and credential stuffing exposure."
  },
  {
    "id": 104,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "WAF",
    "difficulty": "Medium",
    "question": "A Web Application Firewall (WAF) primarily helps by:",
    "options": [
      "Filtering and monitoring HTTP/S traffic to block common web attacks",
      "Replacing secure coding entirely",
      "Encrypting databases automatically",
      "Fixing source code bugs"
    ],
    "correctIndex": 0,
    "explanation": "A WAF can detect/block common attacks (SQLi/XSS patterns) but should complement, not replace, secure coding and patching."
  },
  {
    "id": 105,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "Input Validation",
    "difficulty": "Easy",
    "question": "The best primary defense against many injection attacks is:",
    "options": [
      "Server-side input validation and parameterized queries/safe APIs",
      "Client-side validation only",
      "Hiding error messages only",
      "Using longer URLs"
    ],
    "correctIndex": 0,
    "explanation": "Client-side checks are bypassable; server-side validation and parameterized queries are essential to prevent injection."
  },
  {
    "id": 106,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "SQLi Definition",
    "difficulty": "Easy",
    "question": "SQL Injection is:",
    "options": [
      "An attack that injects malicious SQL through input to manipulate a database query",
      "A DDoS attack on DNS",
      "A wireless encryption method",
      "A firewall rule"
    ],
    "correctIndex": 0,
    "explanation": "SQLi exploits improper handling of user input in SQL queries, allowing attackers to read/modify/delete data or bypass auth."
  },
  {
    "id": 107,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "Classic SQLi Payload",
    "difficulty": "Easy",
    "question": "Which input is a classic example used to test for SQL injection in a login field?",
    "options": [
      "' OR '1'='1",
      "<script>alert(1)</script>",
      "../../etc/passwd",
      "{{7*7}}"
    ],
    "correctIndex": 0,
    "explanation": "' OR '1'='1 is a classic SQLi test payload that can make a WHERE condition always true when queries are unsafely built."
  },
  {
    "id": 108,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "Error-Based SQLi",
    "difficulty": "Medium",
    "question": "Error-based SQL injection relies on:",
    "options": [
      "Database error messages revealing information about structure/queries",
      "Slow network responses only",
      "DNS zone transfers",
      "ARP replies"
    ],
    "correctIndex": 0,
    "explanation": "Verbose DB errors can leak table/column names or query details, helping attackers craft further injections."
  },
  {
    "id": 109,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "Union-Based SQLi",
    "difficulty": "Medium",
    "question": "UNION-based SQL injection is used to:",
    "options": [
      "Combine attacker-controlled SELECT results with the original query output",
      "Flood the database with traffic",
      "Encrypt database tables",
      "Create a new admin user without SQL"
    ],
    "correctIndex": 0,
    "explanation": "UNION-based SQLi appends a UNION SELECT to retrieve data from other tables/columns in the same response."
  },
  {
    "id": 110,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "Blind SQLi",
    "difficulty": "Hard",
    "question": "Blind SQL injection is characterized by:",
    "options": [
      "No direct query output/errors; attacker infers data using true/false or time delays",
      "Seeing full table dumps directly",
      "Only affecting NoSQL DBs",
      "Needing physical access"
    ],
    "correctIndex": 0,
    "explanation": "In blind SQLi the app doesnâ€™t show results/errors, so attackers infer data via boolean conditions or time-based responses."
  },
  {
    "id": 111,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "Time-Based Blind SQLi",
    "difficulty": "Hard",
    "question": "Which technique is typical for time-based blind SQL injection?",
    "options": [
      "Injecting a condition that causes delays (e.g., SLEEP) to infer true/false",
      "Using UNION to print tables",
      "Reading error logs directly",
      "Brute forcing ports"
    ],
    "correctIndex": 0,
    "explanation": "Time-based blind SQLi uses functions like SLEEP() to infer whether conditions are true based on response delays."
  },
  {
    "id": 112,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "SQLi Impact",
    "difficulty": "Easy",
    "question": "Which is a possible impact of successful SQL injection?",
    "options": [
      "Data theft, authentication bypass, data modification/deletion",
      "Improved Wi-Fi signal",
      "Faster DNS resolution",
      "Automatic patching"
    ],
    "correctIndex": 0,
    "explanation": "SQLi can lead to data exfiltration, auth bypass, data tampering, admin takeover, and sometimes OS command execution."
  },
  {
    "id": 113,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "sqlmap",
    "difficulty": "Easy",
    "question": "sqlmap is primarily used for:",
    "options": [
      "Automated detection and exploitation of SQL injection vulnerabilities",
      "Wireless cracking",
      "Network sniffing",
      "Malware sandboxing"
    ],
    "correctIndex": 0,
    "explanation": "sqlmap automates SQLi detection and exploitation, including database enumeration and data extraction (in authorized tests)."
  },
  {
    "id": 114,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "Primary Defense",
    "difficulty": "Easy",
    "question": "The BEST defense against SQL injection is:",
    "options": [
      "Use parameterized queries/prepared statements and input validation",
      "Use client-side validation only",
      "Hide the login page",
      "Block port 80 only"
    ],
    "correctIndex": 0,
    "explanation": "Prepared statements separate code from data, preventing input from changing query structure. Input validation and least privilege are also important."
  },
  {
    "id": 115,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "Least Privilege for DB",
    "difficulty": "Medium",
    "question": "Why should database accounts used by web apps have least privilege?",
    "options": [
      "To limit damage if SQL injection or compromise occurs",
      "To make queries slower",
      "To disable logging",
      "To allow DROP TABLE by default"
    ],
    "correctIndex": 0,
    "explanation": "Least privilege ensures the app account can only perform required actions, reducing impact of SQLi (e.g., no DROP/ADMIN rights)."
  },
  {
    "id": 116,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "Stored Procedure Misconception",
    "difficulty": "Medium",
    "question": "Are stored procedures alone enough to prevent SQL injection?",
    "options": [
      "No, they can still be vulnerable if built dynamically without parameterization",
      "Yes, always safe by default",
      "Only if written in Java",
      "Only on MySQL"
    ],
    "correctIndex": 0,
    "explanation": "Stored procedures help structure, but unsafe dynamic SQL inside them can still be injectable. Parameterization is still required."
  },
  {
    "id": 117,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "WAF Role in SQLi",
    "difficulty": "Medium",
    "question": "How does a WAF help with SQL injection?",
    "options": [
      "It can detect/block common SQLi patterns but does not replace secure coding",
      "It permanently fixes vulnerable code",
      "It makes databases encrypted automatically",
      "It removes the need for testing"
    ],
    "correctIndex": 0,
    "explanation": "WAFs provide an additional defense layer by filtering malicious requests, but code must still use safe query practices."
  },
  {
    "id": 118,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "Wireless Standard",
    "difficulty": "Easy",
    "question": "Which IEEE standard family is used for Wi-Fi wireless LANs?",
    "options": [
      "802.11",
      "802.3",
      "802.1Q",
      "802.15.1"
    ],
    "correctIndex": 0,
    "explanation": "IEEE 802.11 defines Wi-Fi WLAN standards. 802.3 is Ethernet, 802.1Q is VLAN tagging, 802.15.1 is Bluetooth."
  },
  {
    "id": 119,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "WEP Weakness",
    "difficulty": "Easy",
    "question": "Why is WEP considered insecure?",
    "options": [
      "It uses weak encryption (RC4) and flawed IV handling, making it easy to crack",
      "It uses AES-GCMP",
      "It requires certificates always",
      "It cannot transmit data"
    ],
    "correctIndex": 0,
    "explanation": "WEP has fundamental cryptographic weaknesses (small IV space, RC4 flaws) allowing key recovery with captured traffic."
  },
  {
    "id": 120,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "WPA2",
    "difficulty": "Medium",
    "question": "WPA2 commonly uses which encryption standard?",
    "options": [
      "AES-CCMP",
      "WEP-RC4",
      "DES",
      "Plaintext"
    ],
    "correctIndex": 0,
    "explanation": "WPA2 uses AES-CCMP for strong confidentiality and integrity (unlike WEPâ€™s RC4)."
  },
  {
    "id": 121,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "WPA3 Improvement",
    "difficulty": "Medium",
    "question": "A key security improvement in WPA3-Personal is:",
    "options": [
      "SAE (Simultaneous Authentication of Equals) for stronger handshake protection",
      "Use of WEP keys",
      "Open authentication by default",
      "No encryption"
    ],
    "correctIndex": 0,
    "explanation": "WPA3-Personal uses SAE, which resists offline dictionary attacks better than WPA2-PSK handshake capture attacks."
  },
  {
    "id": 122,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "Evil Twin",
    "difficulty": "Medium",
    "question": "An Evil Twin attack is:",
    "options": [
      "A rogue access point set up to mimic a legitimate Wi-Fi network to lure victims",
      "A wired MITM only",
      "A DNS patch",
      "A Bluetooth pairing method"
    ],
    "correctIndex": 0,
    "explanation": "Evil Twin APs impersonate legitimate SSIDs so victims connect, allowing traffic interception or credential capture."
  },
  {
    "id": 123,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "Deauthentication Attack",
    "difficulty": "Medium",
    "question": "A Wi-Fi deauthentication attack is used to:",
    "options": [
      "Force clients to disconnect/reconnect, enabling handshake capture or DoS",
      "Encrypt WPA3 traffic",
      "Patch access points",
      "Improve signal strength"
    ],
    "correctIndex": 0,
    "explanation": "Deauth frames (management frames) can disconnect clients. Attackers use this to capture WPA handshakes or disrupt service."
  },
  {
    "id": 124,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "WPA2 Handshake Capture",
    "difficulty": "Hard",
    "question": "What is the attackerâ€™s goal in capturing a WPA2 4-way handshake?",
    "options": [
      "To perform offline password guessing against the captured handshake",
      "To instantly decrypt all traffic without guessing",
      "To upgrade the AP firmware",
      "To change SSID"
    ],
    "correctIndex": 0,
    "explanation": "Captured WPA2-PSK handshakes can be attacked offline; weak passphrases can be cracked using wordlists/rules."
  },
  {
    "id": 125,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "Aircrack-ng Suite",
    "difficulty": "Easy",
    "question": "Aircrack-ng is commonly used for:",
    "options": [
      "Wireless auditing including capture and WPA/WEP key cracking",
      "SQL injection",
      "Web server hardening",
      "Malware reverse engineering only"
    ],
    "correctIndex": 0,
    "explanation": "Aircrack-ng is a suite for wireless monitoring, packet capture, injection, and key cracking (for authorized testing)."
  },
  {
    "id": 126,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "Rogue AP",
    "difficulty": "Easy",
    "question": "A rogue access point is:",
    "options": [
      "An unauthorized AP connected to a network, creating a security risk",
      "An official corporate AP",
      "A VPN concentrator",
      "A firewall rule"
    ],
    "correctIndex": 0,
    "explanation": "Rogue APs bypass security controls and can allow unauthorized access or be used for MITM attacks."
  },
  {
    "id": 127,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "Wireless Site Survey",
    "difficulty": "Medium",
    "question": "Why perform a wireless site survey in security assessments?",
    "options": [
      "To identify AP coverage, rogue devices, signal leakage, and misconfigurations",
      "To defragment disks",
      "To test SQL queries",
      "To patch Linux kernels"
    ],
    "correctIndex": 0,
    "explanation": "Site surveys map wireless coverage/channels and help detect rogue APs, weak placement, and RF leakage."
  },
  {
    "id": 128,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "WPS Risk",
    "difficulty": "Medium",
    "question": "Why is WPS (PIN mode) risky?",
    "options": [
      "The PIN mechanism is vulnerable to brute-force attacks on many implementations",
      "It uses AES-GCMP only",
      "It requires certificates",
      "It disables SSID broadcast"
    ],
    "correctIndex": 0,
    "explanation": "WPS PIN authentication has design/implementation weaknesses that allow brute-force attacks, making it safer to disable."
  },
  {
    "id": 129,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "Wireless Countermeasure",
    "difficulty": "Easy",
    "question": "Which is a strong Wi-Fi security practice?",
    "options": [
      "Use WPA2/WPA3 with strong passphrase, disable WPS, and segment guest networks",
      "Use WEP with short key",
      "Use open Wi-Fi for corporate devices",
      "Share admin passwords"
    ],
    "correctIndex": 0,
    "explanation": "Strong encryption (WPA2/WPA3), strong credentials, WPS disabled, patching, and network segmentation improve wireless security."
  },
  {
    "id": 130,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "IoT Definition",
    "difficulty": "Easy",
    "question": "What does IoT (Internet of Things) refer to?",
    "options": [
      "Network of physical devices embedded with sensors/software that connect and exchange data",
      "Only desktop computers on the internet",
      "A type of firewall",
      "A programming language"
    ],
    "correctIndex": 0,
    "explanation": "IoT refers to connected physical devices (cameras, sensors, wearables, industrial devices) that collect and exchange data over networks."
  },
  {
    "id": 131,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "IoT Attack Surface",
    "difficulty": "Medium",
    "question": "Why do IoT devices often have a large attack surface?",
    "options": [
      "They are resource-constrained, often poorly patched, use defaults, and expose network services",
      "They always use strong encryption",
      "They have no firmware",
      "They cannot connect to networks"
    ],
    "correctIndex": 0,
    "explanation": "IoT devices often ship with weak defaults, limited update mechanisms, exposed services, and insecure APIs, increasing attack risk."
  },
  {
    "id": 132,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "Default Credentials",
    "difficulty": "Easy",
    "question": "A common IoT security weakness is:",
    "options": [
      "Hardcoded/default credentials left unchanged",
      "Mandatory MFA on all devices",
      "Automatic secure firmware updates always enabled",
      "No network interfaces"
    ],
    "correctIndex": 0,
    "explanation": "Many IoT devices ship with default passwords that users never change, making them easy to compromise (e.g., Mirai botnet)."
  },
  {
    "id": 133,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "Mirai Botnet",
    "difficulty": "Medium",
    "question": "The Mirai botnet primarily compromised IoT devices by:",
    "options": [
      "Using default/weak credentials to log in and install malware",
      "Exploiting only zero-day browser bugs",
      "Physically stealing devices",
      "Using Bluetooth only"
    ],
    "correctIndex": 0,
    "explanation": "Mirai scanned for IoT devices exposed to the internet and logged in using known default credentials, then used them for large DDoS attacks."
  },
  {
    "id": 134,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "OT vs IT",
    "difficulty": "Medium",
    "question": "Operational Technology (OT) primarily focuses on:",
    "options": [
      "Monitoring/controlling physical industrial processes (SCADA/ICS)",
      "Office email systems only",
      "Mobile app development",
      "Website design"
    ],
    "correctIndex": 0,
    "explanation": "OT includes industrial control systems (ICS/SCADA) that manage physical processes like manufacturing, power, and water systems."
  },
  {
    "id": 135,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "MQTT",
    "difficulty": "Medium",
    "question": "MQTT is commonly used in IoT for:",
    "options": [
      "Lightweight publish/subscribe messaging between devices",
      "Video editing",
      "Disk encryption",
      "DNS resolution only"
    ],
    "correctIndex": 0,
    "explanation": "MQTT is a lightweight messaging protocol popular in IoT. Misconfigured brokers (no auth/TLS) can expose sensitive data or allow command injection."
  },
  {
    "id": 136,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "IoT Firmware Security",
    "difficulty": "Medium",
    "question": "Why is insecure firmware a major IoT risk?",
    "options": [
      "Firmware may contain hardcoded keys, backdoors, or vulnerabilities and may be hard to update",
      "Firmware is always encrypted and signed",
      "Firmware cannot be analyzed",
      "Firmware updates are never needed"
    ],
    "correctIndex": 0,
    "explanation": "Firmware flaws can persist across reboots. Hardcoded credentials, unsigned updates, and poor patching make firmware a high-value target."
  },
  {
    "id": 137,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "Shodan",
    "difficulty": "Easy",
    "question": "Shodan is often used by attackers/defenders to:",
    "options": [
      "Discover internet-exposed devices and services (including IoT/ICS)",
      "Crack password hashes",
      "Write exploits automatically",
      "Block DDoS attacks"
    ],
    "correctIndex": 0,
    "explanation": "Shodan is a search engine for internet-connected devices/services. It can reveal exposed IoT devices, cameras, and ICS systems."
  },
  {
    "id": 138,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "IoT Countermeasure",
    "difficulty": "Easy",
    "question": "Which is a good IoT security practice?",
    "options": [
      "Change default credentials, update firmware, disable unused services, and segment IoT networks",
      "Expose all IoT devices directly to the internet",
      "Use default passwords for convenience",
      "Disable logging"
    ],
    "correctIndex": 0,
    "explanation": "IoT hardening includes changing defaults, patching firmware, network segmentation, disabling unused services, and monitoring traffic."
  },
  {
    "id": 139,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "CoAP",
    "difficulty": "Hard",
    "question": "CoAP (Constrained Application Protocol) is:",
    "options": [
      "A lightweight web-like protocol used for constrained IoT devices, often over UDP",
      "A wired Ethernet standard",
      "An email protocol",
      "A database query language"
    ],
    "correctIndex": 0,
    "explanation": "CoAP is designed for constrained IoT nodes/networks and runs over UDP. Misconfigured CoAP endpoints can be abused for amplification or unauthorized access."
  },
  {
    "id": 140,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "ICS/SCADA Risk",
    "difficulty": "Hard",
    "question": "Why is hacking OT/ICS systems especially dangerous?",
    "options": [
      "It can disrupt critical physical infrastructure and safety (power, water, manufacturing)",
      "It only affects email",
      "It only changes wallpapers",
      "It has no real-world impact"
    ],
    "correctIndex": 0,
    "explanation": "OT/ICS attacks can cause real-world physical damage, safety hazards, and service outages in critical infrastructure."
  },
  {
    "id": 141,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "Side-Channel Attack",
    "difficulty": "Hard",
    "question": "A side-channel attack on IoT devices may involve:",
    "options": [
      "Extracting secrets by analyzing power consumption, timing, or electromagnetic emissions",
      "Using SQL injection on IoT only",
      "Sending phishing emails",
      "Changing DNS records"
    ],
    "correctIndex": 0,
    "explanation": "Side-channel attacks exploit physical leakage (power, EM, timing) rather than software flaws to extract keys or sensitive data."
  },
  {
    "id": 142,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Cloud Models",
    "difficulty": "Easy",
    "question": "Which cloud service model provides virtualized computing resources like VMs, storage, and networks?",
    "options": [
      "IaaS",
      "SaaS",
      "PaaS",
      "DaaS only"
    ],
    "correctIndex": 0,
    "explanation": "IaaS (Infrastructure as a Service) provides fundamental compute/storage/network resources. PaaS provides app platform; SaaS delivers ready software."
  },
  {
    "id": 143,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "SaaS Example",
    "difficulty": "Easy",
    "question": "Which is an example of SaaS (Software as a Service)?",
    "options": [
      "Web-based email like Gmail used via browser",
      "A virtual machine you manage yourself",
      "A hypervisor installation",
      "A physical server rack"
    ],
    "correctIndex": 0,
    "explanation": "SaaS delivers applications over the internet; users consume the software without managing underlying infrastructure."
  },
  {
    "id": 144,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Shared Responsibility",
    "difficulty": "Medium",
    "question": "In cloud security, the shared responsibility model means:",
    "options": [
      "Cloud provider secures the cloud infrastructure; customer secures their data/configurations and usage depending on service model",
      "Provider is responsible for everything always",
      "Customer is responsible for physical data centers",
      "No one is responsible"
    ],
    "correctIndex": 0,
    "explanation": "Responsibility is split: provider handles underlying cloud security, while customers must secure configs, identities, data, and workloads they control."
  },
  {
    "id": 145,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Cloud Misconfiguration",
    "difficulty": "Easy",
    "question": "A common cloud security risk is:",
    "options": [
      "Misconfigured storage buckets (publicly exposed S3/blob storage)",
      "Using MFA",
      "Encrypting data at rest",
      "Least privilege IAM policies"
    ],
    "correctIndex": 0,
    "explanation": "Publicly exposed storage buckets due to misconfiguration are a frequent cause of cloud data breaches."
  },
  {
    "id": 146,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "IAM",
    "difficulty": "Medium",
    "question": "IAM in cloud environments is used for:",
    "options": [
      "Managing identities, authentication, and authorization for users/services",
      "Monitoring CPU temperature",
      "Creating VLANs physically",
      "Formatting disks"
    ],
    "correctIndex": 0,
    "explanation": "Identity and Access Management controls who can access which cloud resources and what actions they can perform."
  },
  {
    "id": 147,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Container Risk",
    "difficulty": "Medium",
    "question": "A security risk in containerized environments is:",
    "options": [
      "Using vulnerable container images or misconfigured privileged containers",
      "Containers having no isolation at all ever",
      "Containers cannot be scanned",
      "Images are always safe"
    ],
    "correctIndex": 0,
    "explanation": "Containers can be vulnerable due to outdated images, secrets in images, excessive privileges, or insecure orchestration configs."
  },
  {
    "id": 148,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Serverless Risk",
    "difficulty": "Hard",
    "question": "Which is a security concern in serverless (FaaS) applications?",
    "options": [
      "Over-privileged functions, insecure dependencies, and injection through event inputs",
      "No code is executed",
      "Functions have no permissions",
      "Serverless removes all IAM needs"
    ],
    "correctIndex": 0,
    "explanation": "Serverless still needs security: least-privilege IAM, input validation, dependency management, and monitoring are critical."
  },
  {
    "id": 149,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Cloud Data Breach Cause",
    "difficulty": "Medium",
    "question": "Which issue commonly leads to cloud data breaches?",
    "options": [
      "Weak IAM policies, leaked keys, and misconfigured public resources",
      "Strong MFA and key rotation",
      "Private subnets only",
      "Encrypted backups"
    ],
    "correctIndex": 0,
    "explanation": "Breaches often stem from misconfiguration, exposed credentials/keys, excessive permissions, and lack of monitoring."
  },
  {
    "id": 150,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "API Security in Cloud",
    "difficulty": "Medium",
    "question": "Why is API security critical in cloud environments?",
    "options": [
      "Cloud services are heavily API-driven; exposed/weak APIs can allow unauthorized access and abuse",
      "APIs are never used in cloud",
      "APIs remove authentication",
      "APIs are only for UI themes"
    ],
    "correctIndex": 0,
    "explanation": "Cloud management and app functions rely on APIs. Insecure APIs (broken auth, excessive exposure, no rate limiting) are major attack vectors."
  },
  {
    "id": 151,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "CASB",
    "difficulty": "Hard",
    "question": "What is a CASB (Cloud Access Security Broker)?",
    "options": [
      "A security control point between cloud users and cloud services to enforce policies and visibility",
      "A cloud VM type",
      "A database engine",
      "A DNS record"
    ],
    "correctIndex": 0,
    "explanation": "CASBs provide visibility, data protection, threat protection, and policy enforcement for cloud service usage."
  },
  {
    "id": 152,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Side-Channel in Cloud",
    "difficulty": "Hard",
    "question": "A cloud side-channel/co-residency concern is:",
    "options": [
      "An attacker VM on same physical host may infer information via shared resources",
      "Cloud has no shared hardware",
      "VMs cannot share CPUs",
      "Only physical attacks are possible"
    ],
    "correctIndex": 0,
    "explanation": "Multi-tenant cloud environments share physical resources; side channels may leak information if isolation is weak."
  },
  {
    "id": 153,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Cloud Countermeasure",
    "difficulty": "Easy",
    "question": "Which practice improves cloud security?",
    "options": [
      "Enable MFA, least-privilege IAM, encryption, logging, and configuration audits",
      "Use root account for daily tasks",
      "Make all buckets public",
      "Disable audit logs"
    ],
    "correctIndex": 0,
    "explanation": "Strong IAM, MFA, encryption, logging/monitoring, and continuous configuration assessment are core cloud security controls."
  },
  {
    "id": 154,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "Cryptography Goal",
    "difficulty": "Easy",
    "question": "Which is NOT one of the primary goals of cryptography?",
    "options": [
      "Confidentiality",
      "Integrity",
      "Availability",
      "Non-repudiation"
    ],
    "correctIndex": 2,
    "explanation": "Core cryptography goals are confidentiality, integrity, authentication, and non-repudiation. Availability is a security goal but not a primary cryptographic property."
  },
  {
    "id": 155,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "Symmetric Encryption",
    "difficulty": "Easy",
    "question": "Symmetric encryption uses:",
    "options": [
      "The same key for encryption and decryption",
      "Different public/private keys",
      "No keys",
      "Only hashes"
    ],
    "correctIndex": 0,
    "explanation": "Symmetric algorithms (AES, DES, 3DES) use one shared secret key for both encryption and decryption."
  },
  {
    "id": 156,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "Asymmetric Encryption",
    "difficulty": "Easy",
    "question": "Asymmetric encryption uses:",
    "options": [
      "A public key and a private key pair",
      "One shared password only",
      "Only hashing algorithms",
      "No mathematical keys"
    ],
    "correctIndex": 0,
    "explanation": "Asymmetric cryptography uses key pairs (public/private) for encryption/signatures (e.g., RSA, ECC)."
  },
  {
    "id": 157,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "AES",
    "difficulty": "Easy",
    "question": "AES is best described as:",
    "options": [
      "A symmetric block cipher widely used for secure data encryption",
      "An asymmetric algorithm",
      "A hashing algorithm",
      "A network protocol"
    ],
    "correctIndex": 0,
    "explanation": "AES (Advanced Encryption Standard) is a modern symmetric block cipher with key sizes 128/192/256 bits."
  },
  {
    "id": 158,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "RSA",
    "difficulty": "Easy",
    "question": "RSA is primarily used for:",
    "options": [
      "Asymmetric encryption and digital signatures/key exchange",
      "Symmetric bulk data encryption only",
      "Hashing passwords",
      "Wi-Fi scanning"
    ],
    "correctIndex": 0,
    "explanation": "RSA is an asymmetric algorithm used for secure key exchange, encryption of small data, and digital signatures."
  },
  {
    "id": 159,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "Hash Function",
    "difficulty": "Easy",
    "question": "A cryptographic hash function produces:",
    "options": [
      "A fixed-size digest from input data (one-way)",
      "An encrypted file that can always be decrypted with same hash",
      "A public/private key pair",
      "A random IP address"
    ],
    "correctIndex": 0,
    "explanation": "Hashes (SHA-256, etc.) create fixed-length digests and are designed to be one-way; they are used for integrity and password storage."
  },
  {
    "id": 160,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "MD5/SHA-1 Status",
    "difficulty": "Medium",
    "question": "Why are MD5 and SHA-1 considered weak for security-sensitive uses?",
    "options": [
      "They are vulnerable to collisions/attacks and should not be used for modern security signatures",
      "They are too slow",
      "They produce variable length output",
      "They are symmetric ciphers"
    ],
    "correctIndex": 0,
    "explanation": "MD5 and SHA-1 have collision weaknesses. Modern systems prefer SHA-256/SHA-3 for integrity and signatures."
  },
  {
    "id": 161,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "Digital Signature",
    "difficulty": "Medium",
    "question": "A digital signature provides:",
    "options": [
      "Integrity, authentication, and non-repudiation",
      "Only confidentiality",
      "Only compression",
      "Only network routing"
    ],
    "correctIndex": 0,
    "explanation": "Digital signatures use asymmetric cryptography to prove who signed data and that it was not altered."
  },
  {
    "id": 162,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "PKI",
    "difficulty": "Medium",
    "question": "What is PKI (Public Key Infrastructure)?",
    "options": [
      "A framework of CAs, certificates, keys, and policies for managing public-key trust",
      "A type of symmetric cipher",
      "A firewall product",
      "A wireless protocol"
    ],
    "correctIndex": 0,
    "explanation": "PKI manages digital certificates and public keys, enabling trust through Certificate Authorities (CAs)."
  },
  {
    "id": 163,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "TLS Purpose",
    "difficulty": "Easy",
    "question": "TLS is used to:",
    "options": [
      "Provide encrypted and authenticated communication over networks (e.g., HTTPS)",
      "Replace DNS",
      "Assign IP addresses",
      "Scan ports"
    ],
    "correctIndex": 0,
    "explanation": "TLS secures network communications with encryption, integrity, and server (and optionally client) authentication."
  },
  {
    "id": 164,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "IPsec Modes",
    "difficulty": "Hard",
    "question": "Which are the two main IPsec modes?",
    "options": [
      "Transport mode and Tunnel mode",
      "Public mode and Private mode",
      "Hash mode and Block mode",
      "Active mode and Passive mode"
    ],
    "correctIndex": 0,
    "explanation": "IPsec operates in Transport mode (protects payload) and Tunnel mode (protects entire IP packet, common for VPNs)."
  },
  {
    "id": 165,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "HMAC",
    "difficulty": "Medium",
    "question": "HMAC provides:",
    "options": [
      "Message integrity and authentication using a hash function and secret key",
      "Disk encryption only",
      "Public key distribution",
      "Password salting only"
    ],
    "correctIndex": 0,
    "explanation": "HMAC combines a cryptographic hash with a secret key to verify both data integrity and authenticity."
  },
  {
    "id": 166,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "Steganography",
    "difficulty": "Easy",
    "question": "Steganography is:",
    "options": [
      "Hiding the existence of a message within another medium (image/audio/file)",
      "Encrypting a message with AES",
      "Hashing a password",
      "Signing a certificate"
    ],
    "correctIndex": 0,
    "explanation": "Steganography conceals that a message exists at all, unlike cryptography which conceals the message content."
  },
  {
    "id": 167,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Firewall Purpose",
    "difficulty": "Easy",
    "question": "What is the primary purpose of a firewall?",
    "options": [
      "Monitor and control incoming/outgoing network traffic based on security rules",
      "Encrypt hard drives",
      "Scan for malware signatures inside files only",
      "Provide DNS resolution"
    ],
    "correctIndex": 0,
    "explanation": "A firewall enforces traffic filtering rules between trusted and untrusted networks to reduce unauthorized access."
  },
  {
    "id": 168,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "IDS vs IPS",
    "difficulty": "Easy",
    "question": "What is the main difference between IDS and IPS?",
    "options": [
      "IDS detects and alerts; IPS detects and can actively block/prevent traffic",
      "IDS blocks traffic automatically always; IPS only logs",
      "They are the same",
      "IPS is only for wireless"
    ],
    "correctIndex": 0,
    "explanation": "IDS is primarily detective (monitor/alert). IPS is preventive/detective and can block malicious traffic inline."
  },
  {
    "id": 169,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "HIDS",
    "difficulty": "Medium",
    "question": "A Host-based IDS (HIDS) is deployed:",
    "options": [
      "On individual hosts to monitor system logs, files, and local activity",
      "Only at the network perimeter",
      "Only in cloud DNS",
      "Only on routers"
    ],
    "correctIndex": 0,
    "explanation": "HIDS monitors a specific host (logs, file integrity, processes). NIDS monitors network traffic segments."
  },
  {
    "id": 170,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "NIDS",
    "difficulty": "Medium",
    "question": "A Network-based IDS (NIDS) is best placed:",
    "options": [
      "At strategic network points to monitor traffic for multiple hosts",
      "Inside a single laptop only",
      "Only on USB drives",
      "Only in BIOS"
    ],
    "correctIndex": 0,
    "explanation": "NIDS sensors monitor network segments (e.g., near perimeter, DMZ, critical VLANs) to detect suspicious traffic patterns."
  },
  {
    "id": 171,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Signature-Based Detection",
    "difficulty": "Easy",
    "question": "Signature-based IDS detection works by:",
    "options": [
      "Matching traffic/activity against known attack patterns/signatures",
      "Learning normal behavior only",
      "Blocking all encrypted traffic",
      "Using only honeypots"
    ],
    "correctIndex": 0,
    "explanation": "Signature-based detection compares observed activity to known signatures. It is accurate for known attacks but weak against unknown/zero-day attacks."
  },
  {
    "id": 172,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Anomaly-Based Detection",
    "difficulty": "Medium",
    "question": "Anomaly-based IDS detection works by:",
    "options": [
      "Detecting deviations from a baseline of normal behavior",
      "Matching only known signatures",
      "Using only firewall ACLs",
      "Scanning only ports"
    ],
    "correctIndex": 0,
    "explanation": "Anomaly detection builds a baseline and alerts on deviations. It can detect unknown attacks but may produce more false positives."
  },
  {
    "id": 173,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Honeypot",
    "difficulty": "Easy",
    "question": "What is a honeypot?",
    "options": [
      "A decoy system/resource designed to attract attackers and study their techniques",
      "A production database server",
      "A firewall rule",
      "An antivirus engine"
    ],
    "correctIndex": 0,
    "explanation": "Honeypots are decoy assets that lure attackers, allowing defenders to observe TTPs and gather threat intelligence."
  },
  {
    "id": 174,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Honeynet",
    "difficulty": "Medium",
    "question": "A honeynet is:",
    "options": [
      "A network of honeypots designed to emulate a real environment for attacker observation",
      "A secure corporate LAN",
      "A type of VPN",
      "A DNS firewall"
    ],
    "correctIndex": 0,
    "explanation": "A honeynet is a controlled network of decoy systems used to study attacker behavior in a more realistic environment."
  },
  {
    "id": 175,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Firewall Types",
    "difficulty": "Medium",
    "question": "Which firewall type inspects traffic state and context of connections (not just individual packets)?",
    "options": [
      "Stateful inspection firewall",
      "Packet-filtering firewall only",
      "Physical lock",
      "Hub"
    ],
    "correctIndex": 0,
    "explanation": "Stateful firewalls track connection state (e.g., TCP sessions) and make decisions based on context, improving over simple stateless packet filtering."
  },
  {
    "id": 176,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "WAF vs Network Firewall",
    "difficulty": "Medium",
    "question": "How is a WAF different from a traditional network firewall?",
    "options": [
      "A WAF inspects HTTP/HTTPS application-layer traffic; network firewalls focus on IP/ports/protocols",
      "A WAF replaces all network controls",
      "Network firewalls understand HTML forms deeply",
      "They are identical"
    ],
    "correctIndex": 0,
    "explanation": "WAFs protect web apps by inspecting HTTP(S) requests/responses for attacks like SQLi/XSS. Network firewalls control traffic at network/transport layers."
  },
  {
    "id": 177,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Evasion Technique",
    "difficulty": "Hard",
    "question": "Which technique can be used to evade IDS detection?",
    "options": [
      "Packet fragmentation/obfuscation/encryption of payloads",
      "Patching systems",
      "Enabling MFA",
      "Using strong passwords"
    ],
    "correctIndex": 0,
    "explanation": "Attackers may use fragmentation, encoding, obfuscation, encryption, or low-and-slow tactics to evade IDS signatures and inspection."
  },
  {
    "id": 178,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Bastion Host",
    "difficulty": "Medium",
    "question": "A bastion host is:",
    "options": [
      "A hardened system exposed to an untrusted network, designed to withstand attacks",
      "An unhardened test server",
      "A user workstation",
      "A backup tape"
    ],
    "correctIndex": 0,
    "explanation": "Bastion hosts are specially hardened systems placed in exposed zones (like DMZ) and configured with minimal services and strict controls."
  },
  {
    "id": 179,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "DMZ",
    "difficulty": "Easy",
    "question": "What is a DMZ in network security?",
    "options": [
      "A segmented network zone that hosts public-facing services between internal network and internet",
      "A database encryption method",
      "A wireless channel",
      "A malware type"
    ],
    "correctIndex": 0,
    "explanation": "A DMZ (demilitarized zone) isolates public-facing services (web/mail servers) from the internal network to limit blast radius if compromised."
  },
  {
    "id": 180,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "False Negative (IDS)",
    "difficulty": "Medium",
    "question": "A false negative in an IDS means:",
    "options": [
      "An actual attack occurred but the IDS failed to detect/alert",
      "The IDS alerted on benign traffic",
      "The IDS crashed",
      "The firewall blocked a valid user"
    ],
    "correctIndex": 0,
    "explanation": "False negatives are missed detections (dangerous). False positives are benign events incorrectly flagged as malicious."
  },
  {
    "id": 181,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "TCP Flags",
    "difficulty": "Easy",
    "question": "Which TCP flag is used to gracefully terminate a connection?",
    "options": [
      "FIN",
      "SYN",
      "URG",
      "PSH"
    ],
    "correctIndex": 0,
    "explanation": "The FIN flag signals a graceful connection termination. RST is an abrupt reset, SYN initiates a connection, and ACK acknowledges data."
  },
  {
    "id": 182,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "RST Response",
    "difficulty": "Medium",
    "question": "During scanning, receiving a TCP RST response usually indicates:",
    "options": [
      "The port is closed or the connection was reset",
      "The port is open and serving data",
      "The host is unreachable due to ARP only",
      "The packet was encrypted"
    ],
    "correctIndex": 0,
    "explanation": "An RST (reset) generally indicates a closed port or a refused/reset connection."
  },
  {
    "id": 183,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "ARP Ping",
    "difficulty": "Medium",
    "question": "Why is ARP discovery (-PR) very reliable on a local subnet?",
    "options": [
      "Hosts on the same LAN must respond to ARP for communication",
      "ARP works across the internet",
      "ARP uses TCP port 80",
      "ARP bypasses all routers"
    ],
    "correctIndex": 0,
    "explanation": "On a local subnet, ARP is needed for Layer 2 delivery, making ARP host discovery fast and reliable on LANs (but not across routed networks)."
  },
  {
    "id": 184,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Scan All Ports",
    "difficulty": "Easy",
    "question": "Which Nmap option scans all 65535 TCP ports?",
    "options": [
      "-p-",
      "-F",
      "-top-ports 100",
      "-p 1-1000"
    ],
    "correctIndex": 0,
    "explanation": "-p- instructs Nmap to scan the full port range (1-65535)."
  },
  {
    "id": 185,
    "moduleId": "m03-scanning",
    "moduleName": "Module 03: Scanning Networks",
    "sourceFile": "CEH_Module_3_Scanning.pdf",
    "topic": "Netcat Banner Grabbing",
    "difficulty": "Medium",
    "question": "Which tool can manually connect to a port for banner grabbing?",
    "options": [
      "Netcat (nc)",
      "Aircrack-ng",
      "John the Ripper",
      "Volatility"
    ],
    "correctIndex": 0,
    "explanation": "Netcat can open raw TCP/UDP connections and display service banners, useful for manual enumeration."
  },
  {
    "id": 186,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "Connect Scan Privilege",
    "difficulty": "Medium",
    "question": "Which scan does NOT require raw socket privileges and is used when SYN scan is unavailable?",
    "options": [
      "TCP Connect (-sT)",
      "SYN (-sS)",
      "NULL (-sN)",
      "FIN (-sF)"
    ],
    "correctIndex": 0,
    "explanation": "TCP Connect (-sT) uses the OS connect() call and does not need raw packet privileges."
  },
  {
    "id": 187,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "Open|Filtered Result",
    "difficulty": "Medium",
    "question": "Which scans commonly produce an \"open|filtered\" result when there is no response?",
    "options": [
      "FIN, NULL, Xmas, and UDP scans",
      "TCP Connect only",
      "ARP ping only",
      "Service version scans only"
    ],
    "correctIndex": 0,
    "explanation": "When no response is received, Nmap cannot distinguish open from filtered for FIN/NULL/Xmas/UDP scans."
  },
  {
    "id": 188,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "Maimon Scan",
    "difficulty": "Hard",
    "question": "Nmap Maimon scan (-sM) sends packets with which flags?",
    "options": [
      "FIN/ACK",
      "SYN/ACK",
      "RST only",
      "PSH/URG"
    ],
    "correctIndex": 0,
    "explanation": "Maimon scan sends FIN/ACK probes. Some BSD-derived systems drop them for open ports and send RST for closed ports."
  },
  {
    "id": 189,
    "moduleId": "types-of-scans",
    "moduleName": "Types of Port & Network Scans",
    "sourceFile": "Types_of_Scans.pdf",
    "topic": "Window Scan",
    "difficulty": "Hard",
    "question": "TCP Window scan (-sW) differentiates ports by examining:",
    "options": [
      "TCP Window field in RST responses",
      "HTTP headers",
      "DNS TTL only",
      "ICMP code only"
    ],
    "correctIndex": 0,
    "explanation": "Window scan checks the TCP window size in RST packets from certain systems to infer open vs closed states."
  },
  {
    "id": 190,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "SNMPv3 Security",
    "difficulty": "Hard",
    "question": "Which SNMP version provides authentication and encryption?",
    "options": [
      "SNMPv3",
      "SNMPv1",
      "SNMPv2c",
      "SNMP community v2"
    ],
    "correctIndex": 0,
    "explanation": "SNMPv3 supports authentication and privacy (encryption), unlike v1/v2c which rely on plaintext community strings."
  },
  {
    "id": 191,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "dig Zone Transfer",
    "difficulty": "Easy",
    "question": "Which command can test for a DNS zone transfer?",
    "options": [
      "dig axfr @ns1.example.com example.com",
      "nmap -sV example.com",
      "ping -t example.com",
      "netstat -an"
    ],
    "correctIndex": 0,
    "explanation": "dig axfr requests a zone transfer from a DNS server. Misconfigured servers may leak full zone records."
  },
  {
    "id": 192,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "LDAPS Port",
    "difficulty": "Medium",
    "question": "Which port is used for LDAPS (LDAP over SSL/TLS)?",
    "options": [
      "636",
      "389",
      "3269 only",
      "135"
    ],
    "correctIndex": 0,
    "explanation": "LDAPS uses TCP 636. Standard LDAP uses TCP 389."
  },
  {
    "id": 193,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "RDP Port",
    "difficulty": "Easy",
    "question": "Which port is commonly used by Remote Desktop Protocol (RDP)?",
    "options": [
      "3389",
      "22",
      "23",
      "5901"
    ],
    "correctIndex": 0,
    "explanation": "RDP uses TCP 3389 by default and is a common target for brute force and remote exploitation."
  },
  {
    "id": 194,
    "moduleId": "m04-enumeration",
    "moduleName": "Module 04: Enumeration",
    "sourceFile": "CEH_Module_4_Enumeration.pdf",
    "topic": "SMTP Port",
    "difficulty": "Easy",
    "question": "Which TCP port is the default for SMTP mail transfer?",
    "options": [
      "25",
      "110",
      "143",
      "443"
    ],
    "correctIndex": 0,
    "explanation": "SMTP uses TCP 25 for server-to-server mail transfer (587 is common for submission)."
  },
  {
    "id": 195,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "CVSS Range",
    "difficulty": "Easy",
    "question": "CVSS v3 base scores range from:",
    "options": [
      "0.0 to 10.0",
      "1 to 100",
      "0 to 5",
      "-1 to 1"
    ],
    "correctIndex": 0,
    "explanation": "CVSS scores range from 0.0 (None) to 10.0 (Critical)."
  },
  {
    "id": 196,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "False Negative",
    "difficulty": "Medium",
    "question": "A false negative in vulnerability scanning is:",
    "options": [
      "A real vulnerability that the scanner fails to detect",
      "A fake vulnerability reported",
      "A correctly detected issue",
      "A patched vulnerability"
    ],
    "correctIndex": 0,
    "explanation": "False negatives are missed real vulnerabilities and are dangerous because they create a false sense of security."
  },
  {
    "id": 197,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Vulnerability Validation",
    "difficulty": "Medium",
    "question": "Why should vulnerability scan results be manually validated?",
    "options": [
      "To confirm true positives and remove false positives before remediation",
      "To make the report longer",
      "To avoid patching",
      "To disable scanners"
    ],
    "correctIndex": 0,
    "explanation": "Manual validation confirms exploitability/context and reduces wasted effort on false positives."
  },
  {
    "id": 198,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Common Sources",
    "difficulty": "Easy",
    "question": "Which is a common source of vulnerabilities?",
    "options": [
      "Missing patches, misconfiguration, and weak credentials",
      "Strong MFA and encryption",
      "Regular audits",
      "Proper segmentation"
    ],
    "correctIndex": 0,
    "explanation": "Common sources include unpatched software, insecure configurations, weak/default passwords, and insecure code."
  },
  {
    "id": 199,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "NTLM",
    "difficulty": "Medium",
    "question": "NTLM is primarily:",
    "options": [
      "A Windows authentication protocol suite",
      "A Linux kernel module",
      "A Wi-Fi encryption standard",
      "A SQL feature"
    ],
    "correctIndex": 0,
    "explanation": "NTLM is a Microsoft challenge-response authentication protocol. Its hashes/tickets are targeted in many Windows attacks."
  },
  {
    "id": 200,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Kerberoasting",
    "difficulty": "Hard",
    "question": "Kerberoasting is an attack that:",
    "options": [
      "Requests Kerberos service tickets for SPN accounts and cracks them offline to recover passwords",
      "Poisons ARP tables",
      "Exploits DNS zone transfers",
      "Floods DHCP servers"
    ],
    "correctIndex": 0,
    "explanation": "Kerberoasting abuses Kerberos TGS tickets for service accounts. Weak service account passwords can be cracked offline."
  },
  {
    "id": 201,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Password Defense",
    "difficulty": "Easy",
    "question": "Which control most effectively reduces password attack success?",
    "options": [
      "MFA plus strong passwords and login throttling/lockout",
      "Unlimited login attempts",
      "Shared admin accounts",
      "Default passwords"
    ],
    "correctIndex": 0,
    "explanation": "MFA, strong unique passwords, and rate-limiting/lockout make brute force and credential stuffing far less effective."
  },
  {
    "id": 202,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "NTFS ADS",
    "difficulty": "Hard",
    "question": "NTFS Alternate Data Streams (ADS) can be abused by attackers to:",
    "options": [
      "Hide data/malicious content behind legitimate filenames",
      "Encrypt Wi-Fi traffic",
      "Create VLANs",
      "Speed up hashing"
    ],
    "correctIndex": 0,
    "explanation": "ADS allows extra data streams attached to files on NTFS, which can be abused to hide malicious content."
  },
  {
    "id": 203,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Polymorphic Malware",
    "difficulty": "Hard",
    "question": "Polymorphic malware is designed to:",
    "options": [
      "Change its code/signature while keeping the same functionality to evade detection",
      "Only infect Linux servers",
      "Never execute payloads",
      "Be easy to signature-detect"
    ],
    "correctIndex": 0,
    "explanation": "Polymorphic malware mutates its appearance (often via encryption/packing keys) to evade signature-based AV."
  },
  {
    "id": 204,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Dropper",
    "difficulty": "Medium",
    "question": "A malware dropper is used to:",
    "options": [
      "Deliver and install additional malware payloads on a system",
      "Monitor network speed",
      "Back up files securely",
      "Patch vulnerabilities"
    ],
    "correctIndex": 0,
    "explanation": "Droppers/launchers install or unpack other malicious components onto the victim system."
  },
  {
    "id": 205,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "C2 Channel",
    "difficulty": "Medium",
    "question": "A malware C2 (command-and-control) channel is used to:",
    "options": [
      "Receive attacker commands and exfiltrate data",
      "Update Windows securely",
      "Provide DNS caching",
      "Improve CPU performance"
    ],
    "correctIndex": 0,
    "explanation": "C2 allows attackers to control infected hosts, issue commands, update payloads, and steal data."
  },
  {
    "id": 206,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "RAT",
    "difficulty": "Easy",
    "question": "A Remote Access Trojan (RAT) gives attackers:",
    "options": [
      "Remote control over a compromised machine",
      "A secure VPN",
      "A firewall policy",
      "A patched kernel"
    ],
    "correctIndex": 0,
    "explanation": "RATs provide remote control features like shell access, file transfer, screenshots, and keylogging."
  },
  {
    "id": 207,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "Promiscuous Mode",
    "difficulty": "Medium",
    "question": "Why do sniffers often place a NIC in promiscuous mode?",
    "options": [
      "To capture packets not addressed to the local machine",
      "To increase internet speed",
      "To encrypt packets",
      "To block ARP"
    ],
    "correctIndex": 0,
    "explanation": "Promiscuous mode allows the NIC to pass all frames it sees to the OS/sniffer, not just those addressed to it."
  },
  {
    "id": 208,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "ARP Spoofing Defense",
    "difficulty": "Medium",
    "question": "Which defense helps prevent ARP spoofing?",
    "options": [
      "Dynamic ARP Inspection (DAI) and static ARP entries for critical systems",
      "Using FTP instead of SFTP",
      "Disabling switches",
      "Using hubs"
    ],
    "correctIndex": 0,
    "explanation": "DAI on managed switches validates ARP packets against trusted bindings (e.g., DHCP snooping table), mitigating ARP spoofing."
  },
  {
    "id": 209,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "DHCP Snooping",
    "difficulty": "Medium",
    "question": "DHCP snooping helps defend against:",
    "options": [
      "Rogue DHCP servers and some DHCP-based attacks",
      "SQL injection",
      "XSS",
      "Password hashing"
    ],
    "correctIndex": 0,
    "explanation": "DHCP snooping allows DHCP responses only from trusted ports, blocking rogue DHCP servers."
  },
  {
    "id": 210,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "HTTPS Protection",
    "difficulty": "Easy",
    "question": "How does HTTPS protect against sniffing?",
    "options": [
      "It encrypts HTTP traffic using TLS so captured packets are unreadable without keys",
      "It hides the server IP",
      "It blocks all malware",
      "It prevents phishing emails"
    ],
    "correctIndex": 0,
    "explanation": "HTTPS/TLS encrypts traffic in transit, protecting confidentiality and integrity against passive sniffers."
  },
  {
    "id": 211,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Pharming",
    "difficulty": "Medium",
    "question": "Pharming differs from phishing because it:",
    "options": [
      "Redirects users to fraudulent sites by compromising DNS/hosts rather than only luring with messages",
      "Uses only phone calls",
      "Requires USB drives",
      "Only targets Wi-Fi"
    ],
    "correctIndex": 0,
    "explanation": "Pharming redirects traffic at DNS/host level, so even correctly typed URLs can lead to malicious sites."
  },
  {
    "id": 212,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Watering Hole",
    "difficulty": "Hard",
    "question": "A watering hole attack is:",
    "options": [
      "Compromising a website frequently visited by a target group to infect them",
      "Poisoning a water supply",
      "Sending mass SMS to everyone",
      "Brute forcing RDP"
    ],
    "correctIndex": 0,
    "explanation": "Watering hole attacks compromise sites trusted/visited by the target community to deliver malware selectively."
  },
  {
    "id": 213,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "BEC",
    "difficulty": "Medium",
    "question": "Business Email Compromise (BEC) usually involves:",
    "options": [
      "Impersonating executives/vendors to trick employees into wire transfers or data leaks",
      "Only malware attachments",
      "Wi-Fi jamming",
      "Port scanning"
    ],
    "correctIndex": 0,
    "explanation": "BEC uses social engineering and email impersonation/spoofing to fraudulently redirect payments or obtain sensitive data."
  },
  {
    "id": 214,
    "moduleId": "m09-social-eng",
    "moduleName": "Module 09: Social Engineering",
    "sourceFile": "CEH_Module_9_Social_Engineering.pdf",
    "topic": "Security Awareness",
    "difficulty": "Easy",
    "question": "Which is the best ongoing defense against phishing?",
    "options": [
      "Regular user awareness training and phishing simulations with reporting process",
      "Blocking all email forever",
      "Using HTTP only",
      "Disabling antivirus"
    ],
    "correctIndex": 0,
    "explanation": "Continuous training, simulations, and easy reporting mechanisms significantly reduce phishing success."
  },
  {
    "id": 215,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "HTTP Flood",
    "difficulty": "Medium",
    "question": "An HTTP flood attack is:",
    "options": [
      "A Layer 7 DDoS that sends seemingly legitimate HTTP requests to overwhelm a web app",
      "A Wi-Fi deauth attack",
      "A DNS zone transfer",
      "A SQL injection"
    ],
    "correctIndex": 0,
    "explanation": "HTTP floods overwhelm web servers/apps with大量 HTTP requests that appear legitimate, exhausting resources."
  },
  {
    "id": 216,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "ICMP Flood",
    "difficulty": "Easy",
    "question": "An ICMP flood (Ping flood) attempts to:",
    "options": [
      "Consume bandwidth/CPU by sending大量 ICMP echo requests",
      "Steal credentials",
      "Crack hashes",
      "Deface a website"
    ],
    "correctIndex": 0,
    "explanation": "ICMP floods overwhelm targets with echo requests/replies, consuming network and host resources."
  },
  {
    "id": 217,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "Black Hole Filtering",
    "difficulty": "Hard",
    "question": "A downside of black hole filtering during DDoS mitigation is:",
    "options": [
      "It may drop both malicious and legitimate traffic to the targeted IP",
      "It encrypts traffic",
      "It speeds up attacks",
      "It fixes application bugs"
    ],
    "correctIndex": 0,
    "explanation": "Blackholing routes traffic to nowhere, stopping the flood but also potentially blocking legitimate users (collateral damage)."
  },
  {
    "id": 218,
    "moduleId": "m10-dos-ddos",
    "moduleName": "Module 10: DoS & DDoS Attacks",
    "sourceFile": "CEH_Module_10_Dos_and_DDoS_Attack.pdf",
    "topic": "Rate Limiting",
    "difficulty": "Medium",
    "question": "Rate limiting helps mitigate DoS by:",
    "options": [
      "Restricting the number of requests a source can make in a time window",
      "Disabling DNS",
      "Turning off TLS",
      "Removing firewalls"
    ],
    "correctIndex": 0,
    "explanation": "Rate limiting caps request rates, reducing the impact of floods and brute-force style abuse."
  },
  {
    "id": 219,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Session Token in URL",
    "difficulty": "Medium",
    "question": "Why is putting session IDs in URLs risky?",
    "options": [
      "URLs can leak via logs, referrers, browser history, and shared links",
      "URLs are always encrypted end-to-end",
      "It prevents session fixation",
      "It enables HttpOnly"
    ],
    "correctIndex": 0,
    "explanation": "Session IDs in URLs can be exposed in logs, Referer headers, and history, making hijacking easier."
  },
  {
    "id": 220,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Logout Invalidation",
    "difficulty": "Easy",
    "question": "Why should applications invalidate sessions on logout?",
    "options": [
      "To prevent reuse of old session tokens after the user logs out",
      "To make sessions longer",
      "To store cookies in URLs",
      "To disable HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "Proper logout must invalidate the server-side session so stolen/old tokens cannot be reused."
  },
  {
    "id": 221,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "Reauthentication",
    "difficulty": "Medium",
    "question": "Requiring reauthentication before sensitive actions helps because:",
    "options": [
      "Even if a session is hijacked, attacker cannot perform critical actions without fresh credentials",
      "It disables TLS",
      "It makes CSRF easier",
      "It exposes cookies"
    ],
    "correctIndex": 0,
    "explanation": "Step-up/re-authentication protects high-risk actions (password change, money transfer) from hijacked sessions."
  },
  {
    "id": 222,
    "moduleId": "m11-session-hijacking",
    "moduleName": "Module 11: Session Hijacking",
    "sourceFile": "CEH_Module_11_Session_Hijacking.pdf",
    "topic": "HTTPS Everywhere",
    "difficulty": "Easy",
    "question": "How does HTTPS help prevent session hijacking?",
    "options": [
      "It encrypts session cookies/tokens in transit, preventing sniffing",
      "It makes session IDs predictable",
      "It stores passwords in plaintext",
      "It disables cookies"
    ],
    "correctIndex": 0,
    "explanation": "TLS/HTTPS protects session tokens from network sniffing and tampering on untrusted networks."
  },
  {
    "id": 223,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Directory Listing",
    "difficulty": "Easy",
    "question": "If directory listing is enabled on a web server, an attacker may:",
    "options": [
      "Browse files and discover sensitive resources like backups/configs",
      "Get root access instantly",
      "Disable the firewall",
      "Encrypt the server"
    ],
    "correctIndex": 0,
    "explanation": "Directory listing exposes folder contents and can reveal backup files, scripts, or config files."
  },
  {
    "id": 224,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Patch Management",
    "difficulty": "Easy",
    "question": "Why is patching web server software important?",
    "options": [
      "It fixes known vulnerabilities that attackers can exploit",
      "It increases page font size",
      "It disables logs",
      "It removes TLS"
    ],
    "correctIndex": 0,
    "explanation": "Unpatched web servers are vulnerable to known exploits. Timely patching closes publicly known holes."
  },
  {
    "id": 225,
    "moduleId": "m13-web-server",
    "moduleName": "Module 13: Hacking Web Servers",
    "sourceFile": "M13_Web_Server.pdf",
    "topic": "Least Privilege Service Account",
    "difficulty": "Medium",
    "question": "Why should web servers run under a least-privilege account?",
    "options": [
      "To limit damage if the web server is compromised",
      "To give attackers full admin access",
      "To disable authentication",
      "To make logs public"
    ],
    "correctIndex": 0,
    "explanation": "Least privilege reduces impact of compromise by preventing the web service from accessing unnecessary system resources."
  },
  {
    "id": 226,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "OWASP Top 10",
    "difficulty": "Easy",
    "question": "What is the OWASP Top 10?",
    "options": [
      "A list of the most critical web application security risks",
      "A list of top 10 hackers",
      "A network cable standard",
      "An encryption algorithm"
    ],
    "correctIndex": 0,
    "explanation": "OWASP Top 10 is a widely used awareness document listing critical web application security risks."
  },
  {
    "id": 227,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "Command Injection",
    "difficulty": "Medium",
    "question": "OS command injection happens when:",
    "options": [
      "User input is passed unsafely to system shell commands",
      "A user changes their password",
      "TLS is enabled",
      "A cookie expires"
    ],
    "correctIndex": 0,
    "explanation": "Command injection allows attackers to execute OS commands via vulnerable input handling in applications."
  },
  {
    "id": 228,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "File Inclusion",
    "difficulty": "Medium",
    "question": "Local/Remote File Inclusion (LFI/RFI) vulnerabilities can lead to:",
    "options": [
      "Disclosure of local files or remote code execution depending on configuration",
      "Faster page loads",
      "Stronger encryption",
      "Automatic backups"
    ],
    "correctIndex": 0,
    "explanation": "LFI/RFI flaws include attacker-controlled file paths, potentially exposing files or executing malicious code."
  },
  {
    "id": 229,
    "moduleId": "m14-web-app",
    "moduleName": "Module 14: Hacking Web Applications",
    "sourceFile": "CEH_Module_14_Hacking_Web_App.pdf",
    "topic": "Secure Coding",
    "difficulty": "Easy",
    "question": "Which practice helps prevent web app vulnerabilities?",
    "options": [
      "Secure coding, input validation, output encoding, and security testing",
      "Trusting all user input",
      "Disabling logs",
      "Using default admin/admin"
    ],
    "correctIndex": 0,
    "explanation": "Secure SDLC practices (validation, encoding, parameterized queries, least privilege, testing) prevent common web flaws."
  },
  {
    "id": 230,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "Error Message Leakage",
    "difficulty": "Medium",
    "question": "Why should detailed database errors be hidden from users?",
    "options": [
      "They can reveal schema/query info useful for SQL injection",
      "They improve performance",
      "They enable HTTPS",
      "They prevent backups"
    ],
    "correctIndex": 0,
    "explanation": "Verbose DB errors leak table/column/query details. Show generic errors to users and log details securely."
  },
  {
    "id": 231,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "Input Validation",
    "difficulty": "Easy",
    "question": "Which input handling approach helps prevent SQLi?",
    "options": [
      "Allow-list validation and parameterized queries",
      "Building SQL by string concatenation",
      "Disabling authentication",
      "Relying on client-side JS only"
    ],
    "correctIndex": 0,
    "explanation": "Server-side allow-list validation plus parameterized queries prevents malicious input from altering SQL logic."
  },
  {
    "id": 232,
    "moduleId": "m15-sql-injection",
    "moduleName": "Module 15: SQL Injection",
    "sourceFile": "CEH_Module_15_SQL.pdf",
    "topic": "ORM Safety Note",
    "difficulty": "Medium",
    "question": "Are ORMs automatically safe from SQL injection?",
    "options": [
      "Not always; unsafe raw queries/string concatenation can still be vulnerable",
      "Yes, always 100% safe",
      "Only in Python",
      "Only in PHP"
    ],
    "correctIndex": 0,
    "explanation": "ORMs reduce risk, but developers can still introduce SQLi via unsafe raw queries or improper query construction."
  },
  {
    "id": 233,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "WPA2-Personal Risk",
    "difficulty": "Medium",
    "question": "What is the main weakness of WPA2-Personal when a weak passphrase is used?",
    "options": [
      "Captured handshake can be cracked offline by dictionary/brute-force attacks",
      "It cannot use AES",
      "It requires no password",
      "It blocks all clients"
    ],
    "correctIndex": 0,
    "explanation": "WPA2-PSK handshakes can be captured and attacked offline. Weak passphrases make cracking feasible."
  },
  {
    "id": 234,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "EAP/TLS Enterprise",
    "difficulty": "Hard",
    "question": "WPA2/WPA3-Enterprise commonly uses which framework for authentication?",
    "options": [
      "802.1X/EAP",
      "WEP IVs only",
      "Open system only",
      "ARP"
    ],
    "correctIndex": 0,
    "explanation": "Enterprise Wi-Fi uses 802.1X with EAP methods (e.g., EAP-TLS) for per-user/device authentication."
  },
  {
    "id": 235,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "Disable WPS",
    "difficulty": "Easy",
    "question": "Why is disabling WPS recommended?",
    "options": [
      "WPS PIN is vulnerable to brute-force attacks on many devices",
      "WPS improves AES",
      "WPS enables WPA3 SAE",
      "WPS is required for security"
    ],
    "correctIndex": 0,
    "explanation": "WPS PIN implementations have been vulnerable to brute forcing, making it a common wireless weakness."
  },
  {
    "id": 236,
    "moduleId": "m16-wireless",
    "moduleName": "Module 16: Hacking Wireless Networks",
    "sourceFile": "CEH_Module_16_Hacking_Wireless_Network.pdf",
    "topic": "Wireless Encryption Best Practice",
    "difficulty": "Easy",
    "question": "Which is the best practice for securing home/office Wi-Fi today?",
    "options": [
      "Use WPA3 or WPA2-AES with strong passphrase and updated firmware",
      "Use WEP",
      "Use open network with captive portal only",
      "Hide SSID as the only control"
    ],
    "correctIndex": 0,
    "explanation": "WPA3/WPA2-AES with strong passwords, patched firmware, and disabled WPS provides strong baseline Wi-Fi security."
  },
  {
    "id": 237,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "Default Passwords",
    "difficulty": "Easy",
    "question": "Why are default passwords dangerous on IoT devices?",
    "options": [
      "Attackers can easily guess or look them up to gain access",
      "They make devices faster",
      "They enable encryption",
      "They are required by law"
    ],
    "correctIndex": 0,
    "explanation": "Default credentials are publicly known and widely abused by malware/botnets to compromise IoT devices."
  },
  {
    "id": 238,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "IoT Network Segmentation",
    "difficulty": "Medium",
    "question": "Why should IoT devices be placed on a separate network segment?",
    "options": [
      "To limit lateral movement and blast radius if an IoT device is compromised",
      "To make them public",
      "To disable updates",
      "To remove encryption"
    ],
    "correctIndex": 0,
    "explanation": "Segmentation isolates vulnerable IoT devices from critical systems, reducing impact of compromise."
  },
  {
    "id": 239,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "Firmware Updates",
    "difficulty": "Easy",
    "question": "Regular IoT firmware updates are important because they:",
    "options": [
      "Patch known vulnerabilities and fix security bugs",
      "Increase screen brightness",
      "Disable encryption",
      "Remove authentication"
    ],
    "correctIndex": 0,
    "explanation": "Firmware updates address vulnerabilities and improve security. Unsupported/unpatched IoT devices remain exposed."
  },
  {
    "id": 240,
    "moduleId": "m18-iot",
    "moduleName": "Module 18: IoT & OT Hacking",
    "sourceFile": "CEH_Module_18_IOT.pdf",
    "topic": "Shodan Exposure",
    "difficulty": "Medium",
    "question": "What risk does Shodan highlight for IoT devices?",
    "options": [
      "Internet-exposed devices/services can be discovered and targeted by attackers",
      "Devices become invisible",
      "Encryption is automatic",
      "Passwords are changed"
    ],
    "correctIndex": 0,
    "explanation": "Shodan indexes exposed services, making it easy to find misconfigured or vulnerable internet-facing IoT systems."
  },
  {
    "id": 241,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "S3 Bucket Misconfig",
    "difficulty": "Easy",
    "question": "A common cloud breach happens when:",
    "options": [
      "Storage buckets are accidentally made public",
      "MFA is enabled",
      "Logs are monitored",
      "Data is encrypted"
    ],
    "correctIndex": 0,
    "explanation": "Public/misconfigured storage (e.g., S3 buckets) has caused many real-world data exposures."
  },
  {
    "id": 242,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Shared Responsibility",
    "difficulty": "Medium",
    "question": "In the shared responsibility model, who is typically responsible for configuring IAM and securing customer data?",
    "options": [
      "The customer",
      "The cloud provider only",
      "The ISP",
      "No one"
    ],
    "correctIndex": 0,
    "explanation": "Customers are responsible for securing what they put/configure in the cloud (data, IAM, configs) while provider secures underlying infrastructure."
  },
  {
    "id": 243,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Cloud Logging",
    "difficulty": "Medium",
    "question": "Why are cloud audit logs (like CloudTrail) important?",
    "options": [
      "They record API/activity events for detection, investigation, and compliance",
      "They store passwords in plaintext",
      "They disable MFA",
      "They make buckets public"
    ],
    "correctIndex": 0,
    "explanation": "Audit logs provide visibility into actions and changes, supporting detection and incident response."
  },
  {
    "id": 244,
    "moduleId": "m19-cloud",
    "moduleName": "Module 19: Cloud Computing",
    "sourceFile": "CEH_Module_19_Cloud_Computing.pdf",
    "topic": "Least Privilege IAM",
    "difficulty": "Easy",
    "question": "Least privilege in cloud IAM means:",
    "options": [
      "Granting only the minimum permissions required to perform a task",
      "Giving admin to all users",
      "Using shared root credentials",
      "Disabling MFA"
    ],
    "correctIndex": 0,
    "explanation": "Least privilege limits blast radius by ensuring identities have only necessary permissions."
  },
  {
    "id": 245,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "Symmetric vs Asymmetric",
    "difficulty": "Easy",
    "question": "Which statement is correct?",
    "options": [
      "Symmetric uses one shared key; asymmetric uses a public/private key pair",
      "Symmetric uses two keys; asymmetric uses one",
      "Both use no keys",
      "Hashing is asymmetric encryption"
    ],
    "correctIndex": 0,
    "explanation": "Symmetric encryption uses the same secret key for encrypt/decrypt; asymmetric uses key pairs."
  },
  {
    "id": 246,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "Hash vs Encryption",
    "difficulty": "Medium",
    "question": "What is the key difference between hashing and encryption?",
    "options": [
      "Hashing is one-way; encryption is reversible with the correct key",
      "Hashing is reversible; encryption is not",
      "Both are identical",
      "Hashing needs private key always"
    ],
    "correctIndex": 0,
    "explanation": "Hashes are one-way digests for integrity/password storage. Encryption is designed to be decrypted with the proper key."
  },
  {
    "id": 247,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "Digital Certificate",
    "difficulty": "Medium",
    "question": "A digital certificate is used to:",
    "options": [
      "Bind a public key to an identity, usually signed by a CA",
      "Store passwords in plaintext",
      "Replace firewalls",
      "Perform port scanning"
    ],
    "correctIndex": 0,
    "explanation": "Certificates (X.509) bind identities to public keys and are signed by trusted Certificate Authorities in PKI."
  },
  {
    "id": 248,
    "moduleId": "m20-cryptography",
    "moduleName": "Module 20: Cryptography",
    "sourceFile": "CEH_Module_20_Cryptography.pdf",
    "topic": "HTTPS Trust",
    "difficulty": "Easy",
    "question": "What role do digital certificates play in HTTPS?",
    "options": [
      "They help clients verify the server’s identity and enable trusted TLS connections",
      "They speed up DNS",
      "They block SQL injection",
      "They store session cookies"
    ],
    "correctIndex": 0,
    "explanation": "Certificates let browsers validate the website’s identity (via CA trust) and establish secure TLS connections."
  },
  {
    "id": 249,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Packet Filtering Firewall",
    "difficulty": "Medium",
    "question": "A packet-filtering firewall makes decisions based mainly on:",
    "options": [
      "Source/destination IP, ports, and protocol headers",
      "Full application behavior and user intent always",
      "Malware hash in files only",
      "Keyboard input"
    ],
    "correctIndex": 0,
    "explanation": "Packet filters inspect header fields (IP/port/protocol) and apply ACL rules. They are fast but less context-aware than stateful/NGFW."
  },
  {
    "id": 250,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Stateful Firewall",
    "difficulty": "Medium",
    "question": "A stateful firewall differs from a stateless one because it:",
    "options": [
      "Tracks connection state and allows return traffic for established sessions",
      "Only blocks ICMP",
      "Cannot filter TCP",
      "Uses no rules"
    ],
    "correctIndex": 0,
    "explanation": "Stateful inspection tracks session state (e.g., TCP handshake) and makes context-aware decisions."
  },
  {
    "id": 251,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "NGFW",
    "difficulty": "Medium",
    "question": "A Next-Generation Firewall (NGFW) typically adds:",
    "options": [
      "Deep packet inspection, application awareness, and IPS features",
      "Only MAC filtering",
      "Only physical security",
      "Only DNS caching"
    ],
    "correctIndex": 0,
    "explanation": "NGFWs combine traditional firewalling with DPI, application control, IPS, and sometimes threat intelligence integration."
  },
  {
    "id": 252,
    "moduleId": "ids-firewalls",
    "moduleName": "IDS, Firewalls & Honeypots",
    "sourceFile": "IDS.pdf",
    "topic": "Honeypot Purpose",
    "difficulty": "Easy",
    "question": "A key purpose of deploying a honeypot is to:",
    "options": [
      "Detect and study attacker behavior/TTPs with low false positives",
      "Replace all production servers",
      "Store real customer data",
      "Speed up the internet"
    ],
    "correctIndex": 0,
    "explanation": "Honeypots have no legitimate production use, so interactions are highly suspicious and useful for detection and research."
  },
  {
    "id": 253,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Purpose",
    "difficulty": "Easy",
    "question": "What is the primary purpose of vulnerability analysis?",
    "options": [
      "Identify, classify, and prioritize security weaknesses",
      "Exploit targets without permission",
      "Increase CPU speed",
      "Create malware"
    ],
    "correctIndex": 0,
    "explanation": "Vulnerability analysis identifies and prioritizes weaknesses in systems, networks, and applications so they can be remediated."
  },
  {
    "id": 254,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "CVSS",
    "difficulty": "Easy",
    "question": "Which standard provides a numerical score for vulnerability severity?",
    "options": [
      "CVSS",
      "DHCP",
      "SNMP",
      "SMTP"
    ],
    "correctIndex": 0,
    "explanation": "CVSS (Common Vulnerability Scoring System) scores vulnerability severity on a 0.0-10.0 scale."
  },
  {
    "id": 255,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "NVD/CVE",
    "difficulty": "Easy",
    "question": "Which public database catalogs vulnerabilities using CVE IDs?",
    "options": [
      "NVD",
      "NetBIOS",
      "NAT",
      "Nmap"
    ],
    "correctIndex": 0,
    "explanation": "The National Vulnerability Database (NVD) catalogs CVEs and provides CVSS scores and references."
  },
  {
    "id": 256,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Credentialed Scan",
    "difficulty": "Medium",
    "question": "A credentialed vulnerability scan is preferred because it:",
    "options": [
      "Logs in to inspect patches/configuration for more accurate results",
      "Is always invisible to logs",
      "Requires no permissions",
      "Only scans websites"
    ],
    "correctIndex": 0,
    "explanation": "Authenticated/credentialed scans can inspect local configuration and patch levels, usually giving more accurate and deeper findings."
  },
  {
    "id": 257,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "False Positive",
    "difficulty": "Medium",
    "question": "A false positive in vulnerability scanning means:",
    "options": [
      "A real vulnerability was missed",
      "A vulnerability was reported but does not actually exist",
      "The scan found malware",
      "The host is patched"
    ],
    "correctIndex": 1,
    "explanation": "False positives are reported findings that are not real. Analysts should validate scan results."
  },
  {
    "id": 258,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Web App Assessment",
    "difficulty": "Medium",
    "question": "Which assessment targets issues like SQL injection and XSS?",
    "options": [
      "Web application assessment",
      "Wireless assessment",
      "Database backup assessment",
      "Physical assessment"
    ],
    "correctIndex": 0,
    "explanation": "Web application assessments test for flaws such as SQLi, XSS, CSRF, broken auth, and insecure configurations."
  },
  {
    "id": 259,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Lifecycle First Step",
    "difficulty": "Medium",
    "question": "A common first step in vulnerability management lifecycle is:",
    "options": [
      "Asset discovery and baseline creation",
      "Deleting logs",
      "Exploitation",
      "Ignoring low-risk issues forever"
    ],
    "correctIndex": 0,
    "explanation": "You must know what assets exist before you can assess and manage their vulnerabilities effectively."
  },
  {
    "id": 260,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Nikto",
    "difficulty": "Easy",
    "question": "Nikto is primarily a:",
    "options": [
      "Web server vulnerability scanner",
      "Password cracker",
      "Packet sniffer",
      "Wi-Fi deauther"
    ],
    "correctIndex": 0,
    "explanation": "Nikto scans web servers for dangerous files, outdated versions, and common misconfigurations."
  },
  {
    "id": 261,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Nessus/OpenVAS",
    "difficulty": "Easy",
    "question": "Nessus and OpenVAS are mainly used for:",
    "options": [
      "Vulnerability scanning",
      "Social engineering",
      "Disk imaging",
      "Keylogging"
    ],
    "correctIndex": 0,
    "explanation": "They are vulnerability scanners used to detect missing patches, misconfigurations, and known CVEs."
  },
  {
    "id": 262,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Prioritization",
    "difficulty": "Hard",
    "question": "Which factors matter MOST when prioritizing remediation?",
    "options": [
      "Severity/exploitability and asset criticality/exposure",
      "CVE ID alphabetical order",
      "Scanner brand name",
      "Report page count"
    ],
    "correctIndex": 0,
    "explanation": "Prioritization should combine technical severity/exploitability with business context like asset criticality and exposure."
  },
  {
    "id": 263,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Zero-Day",
    "difficulty": "Medium",
    "question": "A zero-day vulnerability is:",
    "options": [
      "A flaw unknown to the vendor or unpatched at time of discovery/exploitation",
      "A vulnerability with score 0.0 only",
      "A patched bug",
      "A DNS misconfiguration"
    ],
    "correctIndex": 0,
    "explanation": "Zero-days are vulnerabilities with no available patch or prior vendor awareness at exploitation time."
  },
  {
    "id": 264,
    "moduleId": "m05-vulnerability",
    "moduleName": "Module 05: Vulnerability Analysis",
    "sourceFile": "CEH_Module_5_Vulnerability_Analysis.pdf",
    "topic": "Active vs Passive Assessment",
    "difficulty": "Medium",
    "question": "Passive vulnerability assessment mainly involves:",
    "options": [
      "Observing/monitoring without intrusive probing",
      "Launching exploits",
      "Deleting vulnerable services",
      "Brute forcing passwords"
    ],
    "correctIndex": 0,
    "explanation": "Passive assessment observes traffic/configurations with minimal interference, while active assessment probes systems directly."
  },
  {
    "id": 265,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Methodology",
    "difficulty": "Easy",
    "question": "Which is a common system hacking methodology order?",
    "options": [
      "Gain access -> Escalate privileges -> Maintain access -> Cover tracks",
      "Cover tracks -> Scan -> Gain access",
      "Patch -> Backup -> Reboot",
      "Enumerate only -> Stop"
    ],
    "correctIndex": 0,
    "explanation": "System hacking commonly follows gaining access, escalating privileges, executing/maintaining access, and covering tracks."
  },
  {
    "id": 266,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Brute Force",
    "difficulty": "Easy",
    "question": "Which attack tries every possible password combination?",
    "options": [
      "Brute-force attack",
      "Dictionary attack",
      "Phishing",
      "Shoulder surfing"
    ],
    "correctIndex": 0,
    "explanation": "Brute force tries all possible combinations and can eventually succeed but may take very long."
  },
  {
    "id": 267,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Dictionary Attack",
    "difficulty": "Easy",
    "question": "A dictionary attack uses:",
    "options": [
      "A precompiled list of likely passwords/words",
      "All possible combinations",
      "Only biometric data",
      "Only hardware tokens"
    ],
    "correctIndex": 0,
    "explanation": "Dictionary attacks try common words/passwords from wordlists, making them faster against weak passwords."
  },
  {
    "id": 268,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Rainbow Table",
    "difficulty": "Medium",
    "question": "Rainbow tables are used to:",
    "options": [
      "Speed up cracking by mapping precomputed hashes to passwords",
      "Encrypt disks",
      "Capture packets",
      "Harden passwords"
    ],
    "correctIndex": 0,
    "explanation": "Rainbow tables contain precomputed hash-password pairs. Salting passwords defeats this technique."
  },
  {
    "id": 269,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Salting",
    "difficulty": "Medium",
    "question": "What is the main security benefit of password salting?",
    "options": [
      "Same passwords produce different hashes and rainbow tables become ineffective",
      "Passwords become shorter",
      "Hashing is removed",
      "MFA is disabled"
    ],
    "correctIndex": 0,
    "explanation": "Salting adds random data before hashing, producing unique hashes and neutralizing precomputed rainbow tables."
  },
  {
    "id": 270,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Privilege Escalation",
    "difficulty": "Easy",
    "question": "Privilege escalation means:",
    "options": [
      "Gaining higher permissions than originally granted",
      "Removing admin rights",
      "Logging out securely",
      "Encrypting a file"
    ],
    "correctIndex": 0,
    "explanation": "Privilege escalation is obtaining higher-level access (e.g., standard user to admin/root)."
  },
  {
    "id": 271,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "SAM File",
    "difficulty": "Medium",
    "question": "Windows local password hashes are stored in the:",
    "options": [
      "SAM database",
      "/etc/shadow",
      "NTDS only on all PCs",
      "hosts file"
    ],
    "correctIndex": 0,
    "explanation": "Local Windows account hashes are stored in the SAM database (protected by the system)."
  },
  {
    "id": 272,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "/etc/shadow",
    "difficulty": "Medium",
    "question": "On modern Linux systems, password hashes are stored in:",
    "options": [
      "/etc/shadow",
      "/etc/passwd",
      "/etc/hosts",
      "/etc/group"
    ],
    "correctIndex": 0,
    "explanation": "/etc/shadow stores hashed passwords with restricted access; /etc/passwd stores account info."
  },
  {
    "id": 273,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Pass-the-Hash",
    "difficulty": "Hard",
    "question": "Pass-the-Hash allows an attacker to:",
    "options": [
      "Authenticate using a stolen NTLM hash without knowing the plaintext password",
      "Convert hash to plaintext instantly",
      "Disable NTLM",
      "Create rainbow tables"
    ],
    "correctIndex": 0,
    "explanation": "Pass-the-Hash reuses captured NTLM hashes for authentication, bypassing plaintext password cracking."
  },
  {
    "id": 274,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Responder",
    "difficulty": "Hard",
    "question": "Responder is commonly used for:",
    "options": [
      "LLMNR/NBT-NS poisoning to capture/relay NTLM hashes",
      "Wireless deauthentication",
      "SQL injection",
      "Web directory brute force"
    ],
    "correctIndex": 0,
    "explanation": "Responder abuses LLMNR/NBT-NS/mDNS name resolution on internal networks to capture or relay authentication hashes."
  },
  {
    "id": 275,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Maintaining Access",
    "difficulty": "Medium",
    "question": "Which is commonly used to maintain access after compromise?",
    "options": [
      "Backdoor/Trojan",
      "Log rotation",
      "Disk cleanup",
      "Antivirus update"
    ],
    "correctIndex": 0,
    "explanation": "Backdoors and Trojans provide persistent access for attackers unless detected and removed."
  },
  {
    "id": 276,
    "moduleId": "m06-system-hacking",
    "moduleName": "Module 06: System Hacking",
    "sourceFile": "CEH_Module_6_System_Hacking.pdf",
    "topic": "Covering Tracks",
    "difficulty": "Medium",
    "question": "Clearing Windows event logs after compromise is an example of:",
    "options": [
      "Covering tracks",
      "Privilege escalation",
      "Scanning",
      "Enumeration"
    ],
    "correctIndex": 0,
    "explanation": "Covering tracks hides evidence of intrusion by deleting or altering logs and artifacts."
  },
  {
    "id": 277,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Trojan",
    "difficulty": "Easy",
    "question": "A Trojan horse is best described as:",
    "options": [
      "Malware disguised as legitimate software",
      "A self-replicating network worm only",
      "A secure encryption protocol",
      "A hardware keylogger only"
    ],
    "correctIndex": 0,
    "explanation": "Trojans masquerade as useful or legitimate programs but perform malicious actions when executed."
  },
  {
    "id": 278,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Virus vs Worm",
    "difficulty": "Easy",
    "question": "Which statement is correct about viruses and worms?",
    "options": [
      "Viruses need a host/user action; worms can self-replicate automatically",
      "Worms need a host file always",
      "Viruses cannot spread",
      "Both are harmless"
    ],
    "correctIndex": 0,
    "explanation": "Viruses attach to host files and often need user action, while worms self-propagate across networks."
  },
  {
    "id": 279,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Ransomware",
    "difficulty": "Easy",
    "question": "Ransomware typically:",
    "options": [
      "Encrypts/locks data and demands payment",
      "Improves backups automatically",
      "Scans for open ports only",
      "Removes malware"
    ],
    "correctIndex": 0,
    "explanation": "Ransomware denies access to data or systems and demands ransom for restoration."
  },
  {
    "id": 280,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Rootkit",
    "difficulty": "Medium",
    "question": "A rootkit is primarily designed to:",
    "options": [
      "Hide malicious activity and maintain stealthy privileged access",
      "Speed up the OS",
      "Manage user passwords securely",
      "Provide antivirus updates"
    ],
    "correctIndex": 0,
    "explanation": "Rootkits conceal files/processes and enable stealthy persistence with high privileges."
  },
  {
    "id": 281,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Keylogger",
    "difficulty": "Easy",
    "question": "A keylogger is used to:",
    "options": [
      "Record keystrokes to steal sensitive data",
      "Encrypt network traffic",
      "Block ads",
      "Patch systems"
    ],
    "correctIndex": 0,
    "explanation": "Keyloggers capture typed input such as passwords, messages, and credit card numbers."
  },
  {
    "id": 282,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Fileless Malware",
    "difficulty": "Hard",
    "question": "Fileless malware is characterized by:",
    "options": [
      "Running mainly in memory and abusing legitimate tools (living-off-the-land)",
      "Spreading only by floppy disks",
      "Always being a visible .exe on desktop",
      "Requiring no code execution"
    ],
    "correctIndex": 0,
    "explanation": "Fileless malware often uses PowerShell/WMI and memory-resident techniques, leaving fewer disk artifacts."
  },
  {
    "id": 283,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Botnet",
    "difficulty": "Medium",
    "question": "A botnet is:",
    "options": [
      "A network of compromised hosts controlled by an attacker",
      "A secure cloud backup",
      "A type of firewall cluster",
      "An email server"
    ],
    "correctIndex": 0,
    "explanation": "Botnets (zombie networks) are controlled via C2 and used for DDoS, spam, credential theft, etc."
  },
  {
    "id": 284,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Static Analysis",
    "difficulty": "Medium",
    "question": "Static malware analysis means:",
    "options": [
      "Examining malware without executing it",
      "Running malware on production systems",
      "Deleting samples without review",
      "Only checking file size"
    ],
    "correctIndex": 0,
    "explanation": "Static analysis reviews hashes, strings, imports, and code structure without execution."
  },
  {
    "id": 285,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "IoC",
    "difficulty": "Medium",
    "question": "Which is an Indicator of Compromise (IoC)?",
    "options": [
      "Unexpected outbound connection to a known malicious domain",
      "Routine OS update",
      "User changing wallpaper",
      "Normal backup completion"
    ],
    "correctIndex": 0,
    "explanation": "IoCs include suspicious connections, unknown processes, persistence artifacts, and anomalous DNS or file changes."
  },
  {
    "id": 286,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Spyware",
    "difficulty": "Easy",
    "question": "Spyware primarily:",
    "options": [
      "Secretly collects user information without consent",
      "Optimizes CPU cooling",
      "Blocks ransomware",
      "Manages printers"
    ],
    "correctIndex": 0,
    "explanation": "Spyware covertly monitors and exfiltrates user data such as browsing habits and credentials."
  },
  {
    "id": 287,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Logic Bomb",
    "difficulty": "Medium",
    "question": "A logic bomb executes its payload when:",
    "options": [
      "A specific trigger condition is met (date/event/action)",
      "A user opens any website",
      "The CPU temperature rises",
      "The system boots once"
    ],
    "correctIndex": 0,
    "explanation": "Logic bombs remain dormant until a defined trigger condition occurs, then execute malicious actions."
  },
  {
    "id": 288,
    "moduleId": "m07-malware",
    "moduleName": "Module 07: Malware Threats",
    "sourceFile": "CEH_Module_7_Malware_Threats.pdf",
    "topic": "Countermeasure",
    "difficulty": "Easy",
    "question": "Which is a strong malware defense practice?",
    "options": [
      "Regular patching, least privilege, EDR/AV, backups, and user awareness",
      "Disabling updates",
      "Using shared admin passwords",
      "Opening unknown attachments"
    ],
    "correctIndex": 0,
    "explanation": "Layered controls (patching, least privilege, endpoint protection, filtering, backups, training) reduce malware risk."
  },
  {
    "id": 289,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "Sniffing",
    "difficulty": "Easy",
    "question": "Packet sniffing is:",
    "options": [
      "Capturing and analyzing network packets",
      "Encrypting disk drives",
      "Blocking ports",
      "Writing firewall rules"
    ],
    "correctIndex": 0,
    "explanation": "Sniffing captures network traffic for analysis; attackers use it to steal data, defenders use it for troubleshooting/forensics."
  },
  {
    "id": 290,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "Passive Sniffing",
    "difficulty": "Easy",
    "question": "Passive sniffing is most effective on:",
    "options": [
      "Hub/shared-media environments",
      "Fully switched networks with port security only",
      "Encrypted VPN tunnels only",
      "Offline systems"
    ],
    "correctIndex": 0,
    "explanation": "Hubs broadcast traffic to all ports, making passive sniffing easy. Switches limit traffic visibility."
  },
  {
    "id": 291,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "ARP Spoofing",
    "difficulty": "Medium",
    "question": "ARP spoofing enables sniffing by:",
    "options": [
      "Poisoning ARP caches to redirect traffic through the attacker",
      "Upgrading switch firmware",
      "Disabling TCP",
      "Changing DNS root servers"
    ],
    "correctIndex": 0,
    "explanation": "ARP poisoning maps the attacker’s MAC to a victim/gateway IP, enabling MITM and traffic interception."
  },
  {
    "id": 292,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "MAC Flooding",
    "difficulty": "Medium",
    "question": "MAC flooding attacks a switch by:",
    "options": [
      "Overflowing the CAM table so it may fail-open and broadcast frames",
      "Encrypting MAC addresses",
      "Disabling ARP",
      "Increasing VLANs"
    ],
    "correctIndex": 0,
    "explanation": "Flooding fake MACs can overwhelm the CAM table; some switches then flood traffic like a hub."
  },
  {
    "id": 293,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "DHCP Starvation",
    "difficulty": "Hard",
    "question": "DHCP starvation attacks aim to:",
    "options": [
      "Exhaust the DHCP IP pool so legitimate clients cannot get leases",
      "Speed up IP assignment",
      "Secure DHCP with snooping",
      "Patch DHCP servers"
    ],
    "correctIndex": 0,
    "explanation": "Attackers flood DHCP requests to consume all leases, causing denial of service and enabling rogue DHCP attacks."
  },
  {
    "id": 294,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "Rogue DHCP",
    "difficulty": "Hard",
    "question": "A rogue DHCP server can be used to:",
    "options": [
      "Provide malicious gateway/DNS settings to victims",
      "Issue valid TLS certificates",
      "Improve routing security",
      "Block ARP poisoning"
    ],
    "correctIndex": 0,
    "explanation": "Rogue DHCP can hand out attacker-controlled DNS/gateway, redirecting victims to MITM/phishing infrastructure."
  },
  {
    "id": 295,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "Wireshark",
    "difficulty": "Easy",
    "question": "Wireshark is primarily used for:",
    "options": [
      "Packet capture and protocol analysis",
      "Password brute forcing",
      "Malware packing",
      "Port knocking"
    ],
    "correctIndex": 0,
    "explanation": "Wireshark captures and analyzes packets for troubleshooting, security analysis, and forensics."
  },
  {
    "id": 296,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "Sniffing Defense",
    "difficulty": "Easy",
    "question": "The best defense against credential sniffing on the network is:",
    "options": [
      "Use encrypted protocols (HTTPS, SSH, TLS, VPN)",
      "Use Telnet and FTP",
      "Use hubs",
      "Disable switches"
    ],
    "correctIndex": 0,
    "explanation": "Encryption protects confidentiality even if packets are captured by an attacker."
  },
  {
    "id": 297,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "Port Security",
    "difficulty": "Medium",
    "question": "Switch port security helps by:",
    "options": [
      "Limiting allowed MAC addresses on a port",
      "Making cables shielded",
      "Encrypting HTTP",
      "Replacing DNS"
    ],
    "correctIndex": 0,
    "explanation": "Port security can prevent MAC flooding and unauthorized device connections by restricting MACs per port."
  },
  {
    "id": 298,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "SPAN Port",
    "difficulty": "Medium",
    "question": "A SPAN/mirror port is used to:",
    "options": [
      "Copy traffic to a monitoring port for analysis",
      "Block all VLANs",
      "Assign static IPs",
      "Disable sniffing by default"
    ],
    "correctIndex": 0,
    "explanation": "Port mirroring duplicates traffic for IDS/monitoring tools; it must be protected from abuse."
  },
  {
    "id": 299,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "DNS Spoofing",
    "difficulty": "Medium",
    "question": "DNS spoofing can result in:",
    "options": [
      "Redirecting users to malicious sites despite correct domain names",
      "Faster CPU performance",
      "Automatic patching",
      "Encrypted backups"
    ],
    "correctIndex": 0,
    "explanation": "Poisoned DNS responses map legitimate names to attacker IPs, enabling phishing/MITM."
  },
  {
    "id": 300,
    "moduleId": "m08-sniffing",
    "moduleName": "Module 08: Sniffing",
    "sourceFile": "CEH_Module_8_Sniffing.pdf",
    "topic": "MITM",
    "difficulty": "Easy",
    "question": "A MITM attack is when an attacker:",
    "options": [
      "Secretly intercepts and possibly alters communications between two parties",
      "Only performs port scans",
      "Sends marketing emails",
      "Backs up data"
    ],
    "correctIndex": 0,
    "explanation": "Man-in-the-Middle attacks place the attacker between parties to eavesdrop or modify traffic."
  }
];
