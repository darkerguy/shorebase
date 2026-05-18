import requests
import random as rng

class ShorebaseAPIcls:
    """Shorebase for Python."""
    def load(self):
        url = "https://darkerguy.github.io/shorebase/beaches.json";
        data = requests.get(url).json()
        self.db = data
        return data
    
    def loadFromObj(self, obj: list):
        self.db = obj
        return self.db
    
    def get(self, name: str):
        return next((b for b in self.db if b.get("name") == name), None)

    def search(self, **kwargs):
        results = self.db

        for key, value in kwargs.items():
            if not isinstance(value, list):
                value = [value]

            include = [v for v in value if not (isinstance(v, str) and v.startswith("!"))]
            exclude = [v[1:] for v in value if isinstance(v, str) and v.startswith("!")]
            if include:
                results = [b for b in results if b.get(key) in include]
            if exclude:
                results = [b for b in results if b.get(key) not in exclude]

        return results

    def random(self):
        return rng.choice(self.db) if self.db else None
    
    def countries(self):
        return list({b.get("country") for b in self.db})
    
    def exists(self, name: str):
        if self.get(name) != None:
            return True
        else:
            return False
    
    def emojis(self):
        return list({b.get("icon") for b in self.db if b.get("icon")})
    
Shorebase = ShorebaseAPIcls()
__all__ = ["Shorebase"]