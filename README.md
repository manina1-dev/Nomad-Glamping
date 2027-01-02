# Nomad Glamping

Στατικό site παρουσίασης (HTML / CSS / JavaScript, χωρίς build).

- `index.html`, `around.html`: ελληνικά. `en/index.html`, `en/around.html`: αγγλικά. Κάθε αλλαγή στο κείμενο γίνεται και στις δύο γλώσσες.
- `css/style.css`: εμφάνιση
- `js/main.js`: μενού, φωτογραφίες, ημερολόγιο, φόρμα. Η περίοδος λειτουργίας είναι στα `OPEN_FROM` και `OPEN_UNTIL`.
- `js/tent.js`: η σκηνή «Μπείτε μέσα», με GSAP από το `js/vendor`. Χωρίς αυτό, οι τρεις φωτογραφίες φαίνονται η μία κάτω από την άλλη.
- `assets/photos`, `assets/thumbs`: φωτογραφίες (μεγάλες και μικρογραφίες)
- `assets/availability.json`: το γράφει αυτόματα ο συγχρονισμός με Airbnb και Booking. Μην το αλλάζετε με το χέρι.

Όταν αλλάζει αρχείο στα `css` ή `js`, αλλάξτε και τον αριθμό `?v=` στις τέσσερις σελίδες.

## Τοπική προεπισκόπηση

```bash
python3 -m http.server 8000
```

## Δημοσίευση στο GitHub Pages

Settings → Pages → Source: «Deploy from a branch» → επιλέξτε branch και φάκελο `/ (root)`.
