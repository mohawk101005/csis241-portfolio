1. in our first any.run example we see the malscious peice happens via an excel document asking for permission to enable editing and permissions. once the permission is given the program starts running command line arguments, using it to run stuff like downloding and runing remote html files and other suspsious activity
of the steps of the cyber killchain, we can assume recon,weponization and delivery ahve allredy been done in order to get the excel file to the person in the first place (probly thru some sort of phishing). the enabling of the comands by the user diue to the excel asking is the explotation, and then instaltion and command and control is done by the user once it allowed to

example a vs b
    * a
    uses excel phsising 
    asks to enable editing
    then installs remote html using mshta in command line
    *b
    uses word instead
    once again asks to enable editing, using more ""belovble"" ask saying it was made in ios
    uses encoded powershell commans to run conhost

both use hidden commands imbeded into office 365 software. one uses analyzble command line arguments while the other uses encoded commands to hide it

the simler outcome is better at catching it as thats shared acros emotet use vs the diffrences as those are small details in how there doing the malscious code and hiding it that change all the time to deal with antivirus flagging

one defesnive stage is antivirus flagging potenolly malscious downloads or downloads witch have been flagged in there database witch hapens in the install phase