from urllib import request, error
from bs4 import BeautifulSoup
import pandas as pd

class BreakException(Exception):
    pass

class SkipException(Exception):
    pass

names, links, islands_lists, acts_lists, likes_lists, bios, first_discovered, tiles, inventory, beds, time_limit, level_available, release_year, breeding_combos = [], [], [], [], [], [], [], [], [], [], [], [], [], []

url_starter = "https://mysingingmonsters.fandom.com"
headers = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:159.0) "
        "Gecko/20100101 Firefox/159.0"
    ),
    "Accept-Language": "en-US,en;q=0.9",
    "Host": "mysingingmonsters.fandom.com",
    "Referer": "https://mysingingmonsters.fandom.com/"
}
resp = None
requested = False

while not requested:
    try:
        req = request.Request(url_starter + "/wiki/Monsters", headers=headers)
        resp = request.urlopen(req)
        requested = True
    except error.HTTPError as e:
        print(">http error")

data = resp.read()
soup = BeautifulSoup(data, "html.parser")
tables = soup.find_all("table")

print("beginning parsage")

max_monsters = -1 # for testing, set to -1 to process all monsters
starting_monster = "" # for testing, set to blank for all monsters
has_started = False
monster_count = 0
parsed_epic_wubbox = False

try:
    for table in tables:
        if table.has_attr("class"):
            if len(table["class"]) == 1:
                table_rows = table.find_all("tr")

                for tr in table_rows:
                    table_datas = tr.find_all("td")

                    for td in table_datas:
                        # almost each td is a monster
                        # which has an image link, a text link, and may have a set of elements too
                        # so we only want the second anchor tag

                        try:
                            a_tags_all = td.find_all("a")
                            a_tags = []

                            for a_tag in a_tags_all:
                                if not a_tag.find_parents("span"):
                                    a_tags.append(a_tag)

                            if a_tags:
                                if len(a_tags) > 0:
                                    schmoney = a_tags[0]

                                    # get name
                                    monster_name = schmoney.text.strip()

                                    # get link
                                    link = url_starter + schmoney["href"].strip()

                                    if (monster_name == "Plant"):
                                        if (parsed_epic_wubbox):
                                            raise SkipException
                                        
                                        monster_name = "Epic Wubbox"
                                        link = url_starter + "/wiki/Epic_Wubbox"
                                        parsed_epic_wubbox = True
                                    
                                    if (monster_name == "Glowbes"):
                                        raise SkipException
                                    
                                    if (starting_monster != "" and not has_started):
                                        if monster_name == starting_monster:
                                            has_started = True
                                        else:
                                            raise SkipException

                                    monster_count += 1
                                    print(monster_name)

                                    do_parse_stuff = False
                                    monster_resp = None

                                    while not do_parse_stuff:
                                        try:
                                            monster_req = request.Request(link, headers=headers)
                                            monster_resp = request.urlopen(monster_req)
                                            do_parse_stuff = True
                                        except:
                                            print("    >http error")
                                    
                                    monster_data = monster_resp.read()
                                    monster_soup = BeautifulSoup(monster_data, "html.parser")

                                    # get islands and acts
                                    island_string = ""
                                    act_string = ""

                                    island_div = monster_soup.find("div", attrs = {"data-source": "island(s)"})
                                    if not island_div: raise SkipException
                                    act_div = monster_soup.find("div", attrs = {"data-source": "act(s)"})

                                    names.append(monster_name)
                                    links.append(link)

                                    island_links = island_div.find_all("a")

                                    for island_link in island_links[1::]:
                                        if not island_link.text.strip().startswith("Mirror") and len(island_link.find_all("img")) == 0:
                                            island_string += island_link.text.strip() + "&"
                                    
                                    islands_lists.append(island_string)

                                    if act_div:
                                        act_links = act_div.find_all("a")

                                        for act_link in act_links:
                                            act_string += act_link.text.strip() + "&"
                                        
                                        acts_lists.append(act_string)
                                    else:
                                        acts_lists.append("")

                                    # get inventory and time limit
                                    inventory_div = monster_soup.find("div", attrs = {"data-source": "wublin inventory"})
                                    if inventory_div:
                                        if inventory_div.find("div").find(string=True, recursive=False) and inventory_div.find("div").find(string=True, recursive=False).strip() != "":
                                            time_limit.append(inventory_div.find("div").find(string=True, recursive=False).strip().split()[2])
                                        elif monster_name == "Dwumrohl": # why fandom why
                                            time_limit.append(14)
                                        else:
                                            time_limit.append(0)

                                        inventory_text = ""

                                        for da_span in inventory_div.find_all("span"):
                                            if da_span.find("a"): # monster
                                                inventory_text += da_span.find("a")["title"] + ":"
                                            else: # monster count
                                                da_count_sup = da_span
                                                da_count = da_count_sup.text.strip().replace("x", "")
                                                inventory_text += da_count + "&"
                                        
                                        inventory.append(inventory_text)
                                    else:
                                        inventory.append("")
                                        time_limit.append(0)

                                    # get some other data idk
                                    dibs_td = monster_soup.find("td", attrs = {"data-source": "first discovered"})
                                    if dibs_td:
                                        if "Minor:" in dibs_td.text.strip():
                                            if "&" in dibs_td.text.strip():
                                                first_discovered.append(dibs_td.text.strip().replace("Major & Minor: ", ""))
                                            else:
                                                first_discovered.append(dibs_td.text.strip().replace("Minor:", "&Minor:"))
                                        else:
                                            first_discovered.append(dibs_td.text.strip())
                                    else:
                                        first_discovered.append("")
                                    
                                    level_db = monster_soup.find("td", attrs = {"data-source": "available"})
                                    if level_db:
                                        level_available.append(level_db.find("b").text.strip().replace("Available at Level ", ""))
                                    else:
                                        level_available.append("")
                                    
                                    beds_db = monster_soup.find("td", attrs = {"data-source": "beds required"})
                                    if beds_db:
                                        gruh = beds_db.find("b")
                                        if gruh:
                                            da_beds = gruh.text.strip().split()[0]
                                            if da_beds == "N/A" or da_beds == "Zero":
                                                beds.append(0)
                                            else:
                                                beds.append(da_beds)
                                        else:
                                            beds.append("")
                                    else:
                                        beds.append("")
                                    
                                    space_db = monster_soup.find("td", attrs = {"data-source": "size"})
                                    if space_db:
                                        tiles.append(space_db.find("b").text.strip()[0])
                                    else:
                                        tiles.append("")
                                    
                                    released_db = monster_soup.find("div", attrs = {"data-source": "release date"})
                                    if released_db:
                                        release_year.append(released_db.find("div").text.strip().split()[0].split(sep="-")[0])
                                    else:
                                        release_year.append(0)

                                    # get likes on each island or polarity
                                    h2s = monster_soup.find_all("h2")
                                    likes_header = None
                                    likes_string = ""

                                    for h2 in h2s:
                                        spans = h2.find_all("span", recursive = False)
                                        if len(spans) == 2:
                                            if spans[0].text.strip() == "Likes":
                                                likes_divs = []

                                                first_like_div = h2.find_next("p").find_next("div")
                                                likes_divs.append(first_like_div)

                                                if first_like_div:
                                                    for sibling in first_like_div.next_siblings:
                                                        if sibling.name == "p":
                                                            break

                                                        if sibling.name == "div":
                                                            likes_divs.append(sibling)

                                                for like_div in likes_divs:
                                                    like_link_list = like_div.find_all("a")

                                                    if len(like_link_list) > 1:
                                                        like_link = like_link_list[1]
                                                        done_linkie = False

                                                        if len(like_link_list) > 2:
                                                            for linkie in like_link_list[2::]:
                                                                if linkie.has_attr("title"):
                                                                    linkie_title = linkie["title"]
                                                                    if linkie_title != "Experience" and linkie_title != "Mystery Likes":
                                                                        likes_string += linkie_title + ":" + like_link.text.strip() + "&"
                                                                        done_linkie = True

                                                        if not done_linkie:
                                                            likes_string += "All:" + like_link.text.strip() + "&"
                                                
                                            elif spans[0].text.strip() == "Polarity":
                                                polarity_table = h2.find_next("table")

                                                for pol_td in polarity_table.find_all("td"):
                                                    like_link = pol_td.find_all("a")[1]
                                                    likes_string += like_link.text.strip() + "&"
                                    
                                    likes_string.replace("\"", "")
                                    likes_lists.append(likes_string)

                                    # get bio
                                    bio_table = monster_soup.find("table", class_ = "quote")
                                    bio_tds = bio_table.find_all("td")
                                    for br in bio_tds[1].find_all("br"):
                                        br.replace_with("\n")
                                    bios.append(bio_tds[1].get_text().strip())

                                    # get breeding combos
                                    breeding_table = monster_soup.find("table", class_ = "breedingcombo")
                                    breeding_combo_string = ""
                                    if breeding_table:
                                        breeding_trs = breeding_table.find_all("tr")

                                        for beeding_tr in breeding_trs:
                                            breeding_tds = beeding_tr.find_all("td")

                                            if len(breeding_tds) == 3:
                                                if len(breeding_tds[0].find_all("a")) > 1 and len(breeding_tds[2].find_all("a")) > 1:
                                                    breeding_monster_0 = breeding_tds[0].find_all("a")[1].get_text().strip()
                                                    breeding_monster_1 = breeding_tds[2].find_all("a")[1].get_text().strip()
                                                    
                                                    breeding_combo_string += "All:" + breeding_monster_0 + "*" + breeding_monster_1 + "&"
                                            elif len(breeding_tds) == 4:
                                                if len(breeding_tds[1].find_all("a")) > 1 and len(breeding_tds[3].find_all("a")) > 1:
                                                    island_name = breeding_tds[0].find_all("a")[1].get_text().strip()
                                                    breeding_monster_0 = breeding_tds[1].find_all("a")[1].get_text().strip()
                                                    breeding_monster_1 = breeding_tds[3].find_all("a")[1].get_text().strip()

                                                    if island_name == "Fire Islands":
                                                        breeding_combo_string += "Fire Haven:" + breeding_monster_0 + "*" + breeding_monster_1 + "&"
                                                        breeding_combo_string += "Fire Oasis:" + breeding_monster_0 + "*" + breeding_monster_1 + "&"
                                                    else:
                                                        breeding_combo_string += island_name + ":" + breeding_monster_0 + "*" + breeding_monster_1 + "&"
                                    
                                    breeding_combos.append(breeding_combo_string)
                            
                                    if (monster_count == max_monsters):
                                        raise BreakException
                        except SkipException:
                            pass
except BreakException:
    pass

df = pd.DataFrame({"name": names,
                    "link": links,
                    "islands": islands_lists,
                    "acts": acts_lists,
                    "likes/polarity": likes_lists,
                    "bio": bios,
                    "size": tiles,
                    "beds": beds,
                    "level_available": level_available,
                    "first_discovered": first_discovered,
                    "release_year": release_year,
                    "inventory": inventory,
                    "time_limit": time_limit,
                    "breeding_combos": breeding_combos})

df.to_csv("./msmTools/monsterData.csv")
