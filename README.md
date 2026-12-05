# ROM Library Synchronization Tool

## The Problem

> I recently got a Steam Deck (LCD model; 256GB) as a Christmas present from my [best friend](https://github.com/Gyrfalke24).

- While I am not that interested in playing heavy/AAA titles on it, I proposed to myself the goal on making this device an emulation machine.
- Many retro consoles (Atari 2600, Atari 7800, NES, SNES, etc.) have games so small in size that you can download their entire catalog without consuming a lot of storage space.
    - Example 1: 900 Atari 2600 ROMs amount to just 39.5 MB.
    - Example 2: 8009 NES ROMs amount to 3.7 GB.

> Aware of this fact, I went ahead and downloaded entire ROM catalogues for multiple retro consoles. However, this imposed a problem: **Many of these ROMs I downloaded were duplicates!**. How should I deal with them?

- In essence, what I wanted was a way to have entire game collections for a given set of retro consoles, **without all the duplicates I downloaded from the archives**.
- This is why this personal project was born. `rom-library-sync-tool` is a Node.js program that performs two main tasks:

1. Read ROM filenames from "console" folders to produce a *curated list* that attempts to de-duplicate games as much as possible via a series of "filter" functions.
2. Upload and synchronize each curated list of games to one or multiple devices.

> Initially, this project began with only the synchronization of ROM files in mind. However, once I learned about *game scrapers*, which allow you to download *media* (images and videos) for games, and also fetch *metadata* about them (game description, rating, publisher, developer, etc.), I adapted this program to also have the option to synchronize them alongside the ROM files themselves.

---

## ROM Labels: How Filtering Works

> All of the ROMs I downloaded have filenames that can be divided into two main sections: (1) the *game name*, and (2) the *game labels*.
> 
> Consider the `Metroid` game for the `NES`. My catalogue contains *four* duplicates for this game:

1. `Metroid (USA).nes`
2. `Metroid (USA) (Virtual Console).nes`
3. `Metroid (Europe).nes`
4. `Metroid (Europe) (Virtual Console).nes`

- As I mentioned at the beginning, the ROM files I downloaded follow a similar structure in their filename:

```
<game-name> (<label-1>) (<label-2>) (<label-3>).<extension>
```

- The filter functions you will find in the source code mainly process the *labels* found in the ROM filename.
- In the case of `Metroid`, I applied filters so only the first game, `Metroid (USA).nes`, passes through them.

> One of the filters checks for a *country-related label* in the ROM filename. Most ROMs have it, so I realized this filter was a good starting point to begin the de-duplication process.

- My bias favors american releases over other countries.
- Therefore, the filter checks if there is a `USA` label in *any* of the four `Metroid` NES ROM filenames above.
- Since the `USA` label is found in the first (`Metroid (USA).nes`) and second (`Metroid (USA) (Virtual Console).nes`) games, the third (`Metroid (Europe).nes`) and fourth (`Metroid (Europe) (Virtual Console).nes`) games are deleted from the final, curated list.
- The name of this filter is [`unselectManyByCountryPriorityList`](https://github.com/AlejandroRodarte/rom-library-sync-tool/blob/main/src/lib/helpers/mutate/consoles/title/filters/unselect/unselect-many-by-country-priority-list.helper.ts)

> Another filter checks if there is a `Virtual Console` label in the ROM filename.

- `Virtual Console` labels indicate games that were available via some kind of Nintendo digital store.
- Therefore, the filter simply **deletes** all games that have this label slapped into its filename.
- This effectively deletes the second duplicate `Metroid` game (`Metroid (USA) (Virtual Console).nes`), leaving us only with the first game, `Metroid (USA).nes`.
- The name of this filter is [`unselectManyByBannedLabelSegmentsPriorityList`](https://github.com/AlejandroRodarte/rom-library-sync-tool/blob/main/src/lib/helpers/mutate/consoles/title/filters/unselect/unselect-many-by-banned-label-segments-priority-list.helper.ts)

> More filters like these exist across the source code which, as mentioned, attempt to de-duplicate my ROM catalogues as much as possible. My main objective was to end up with **one ROM filename per game**.

---

## Not Only Games can be Synchronized

> Everything explained so far revolves around filtering and synchronizing ROM files. However, as mentioned at the start of this README file, this is not the only content that you can synchronize on your devices.

- This program contemplates a concept I called *"content target"*.
- A "content target" is an abstract term that refers to *something* that you want to synchronize between your archive/database and your device(s).

> For example: the `roms` content target does what you would expect: synchronize ROM files between your ROM archive/database and your device(s). However, this application supports **two** more content targets: `media`, and `es-de-gamelists`.

### The `roms` Content Target

> This content target refers to the ROM files themselves. In other words, to the *actual games*.

- As an example, let your NES ROM database catalog live in `/media/user/external-hdd/games/Emulation/roms/nes`.
    - It is **necessary** for all of your ROM files to exist below this path. Subfolders (nested folders) below this path are NOT supported by this program at the time.
    - The only exception is if the ROM game itself comes in the form of a directory and not a file.
    - An example of this would be a game called `Kid Dracula (World) (Castlevania Anniversary Collection)`. This game comes in the form of a directory, which has two files inside: (1) the ROM file itself (`Kid Dracula (World) (Castlevania Anniversary Collection).nes`), and (2) a save file (`Kid Dracula (World) (Castlevania Anniversary Collection).sav`).
    - This is treated by the program as a ***ROM directory*** and NOT as your typical ROM file. Code exists to handle these special situations.
    - However, arbitrary subfolders below your console's ROM database directory path (for organizational purposes) is not currently supported by this program.
- If you pick `nes` as a console you want to synchronize games on your device(s), the program will apply filters against all the files found within `/media/user/external-hdd/games/Emulation/roms/nes`.

### The `media` Content Target

> This content target refers to media (images and video) that exists for a particular game.
> 
> [EmulationStation](https://emulationstation.org/) is a graphical UI that allows you to access all of your ROMs in one place. Inside the application, there is an option that allows you to **scrape media for your games**. The default scraper it uses is the one from [ScreenScraper](https://www.screenscraper.fr/).

- EmulationStation divides media into multiple categories, since you can scrape *different types of media* per game. At the time of writing this node, there are **11 media types to select from:** 

1. `covers`: Downloads the game's *front cover boxart*.
2. `backcovers`: Downloads the game's *back cover boxart*.
3. `manuals`: Downloads the game's *manual*.
4. `marquees`: Downloads the game's *marquee or logo*.
5. `titlescreens`: Downloads the game's official *title screen* that shows up when you boot it.
6. `3dboxes`: Downloads a *3D version* of the game's front cover boxart.
7. `physicalmedia`: Downloads a picture of the game's *physical version* (cartridge, disk, flash cart).
8. `screenshots`: Downloads a sample screenshot taken during gameplay.
9. `fanart`: Downloads an unofficial image that is related to the game.
10. `videos`: Downloads a sample video that represents a snippet of the game's gameplay.
11. `miximages`: **Composite image**, built from other media types. It is normally an image that combines the `3dboxes` image, `marquees` image, `screenshots` image, and `physicalmedia` image, all into one sole image.

> When media is downloaded for a game, all filenames will be derived from the ROM filename.
> 
> For example, if you download the front cover (`covers` media type), screenshot (`screenshots` media type) and cartridge (`physicalmedia` media type) images for NES game `Metroid (USA).nes`, all image filenames will begin with `Metroid (USA)` (we will call this the *ROM basename* ). The extension type will depend on what was fetched from the scraper. For images, they usually are `.png` or `.jpg` extensions. For videos, they usually are `.mov` extensions. For manuals, they usually are `.pdf` extensions.

- Let's go back to our NES example, where we had the ROM database catalog living in path `/media/user/external-hdd/games/Emulation/roms/nes`.
- Similar to how the `roms` content target works with ROM database catalogues, the `media` content target will work with *media database catalogues* which, by nature, has a more complex structure than the former.

> Let our NES media database catalog live in `/media/user/external-hdd/games/Emulation/tools/downloaded_media/nes`.

- Below that path, there should be subfolders with names associated to the media types you want to synchronize.
- For example, let's say that, for the `nes` console, you are interested in synchronizing three media types: `miximages`, `marquees`, and `manuals`.
- Therefore, you should have three more paths in your media database catalog:

1. `/media/user/external-hdd/games/Emulation/tools/downloaded_media/nes/miximages` for the `miximages` media type.
2. `/media/user/external-hdd/games/Emulation/tools/downloaded_media/nes/marquees` for the `marquees` media type.
3. `/media/user/external-hdd/games/Emulation/tools/downloaded_media/nes/manuals` for the `manuals` media type.

> Assuming you have downloaded media for game `Metroid (USA).nes`, you should have filepaths similar to what's displayed below:

1. `/media/user/external-hdd/games/Emulation/tools/downloaded_media/nes/miximages/Metroid (USA).jpg`.
2. `/media/user/external-hdd/games/Emulation/tools/downloaded_media/nes/marquees/Metroid (USA).png`.
3. `/media/user/external-hdd/games/Emulation/tools/downloaded_media/nes/manuals/Metroid (USA).pdf`.

- If you were to decide to synchronize `media` for a set of consoles across your devices, it will make use of whatever media files you have in your media database catalog.

### The `es-de-gamelists` Content Target

> Besides media, EmulationStation (via the scraper tool) also allows you to download *game metadata*, which is additional information about the game itself (description, release date, developer, publisher, genre, players, etc.).

- This information is stored in XML format.
- Since it's all plaintext, these XML files are not that large in size, even if you fetch metadata for many games.
    - For example, metadata for my entire NES catalog is about ~65000 lines long, and is only 5.1MB in size.

> For this content target, the programs expects you to have an *XML gamelist database*.

- Let your NES XML gamelist database be located in `/media/user/external-hdd/games/ES-DE/gamelists/nes/gamelist.xml`.
- If you were to decide to synchronize `es-de-gamelists` for a set of consoles across your devices, it will make use of what you currently have in that XML gamelist database file.

---

## How Synchronization Works

> This program behaves differently, depending on the *mode* you select. There are *three* main modes to choose from, which reflect the main procedure to follow in order to guarantee a correct synchronization of your roms/media/gamelists across multiple devices.

### List Mode

> `list` is the first mode you should use when beginning to synchronize your devices.

- What this mode does is simply *copy over the directory/file contents* from the device paths that will be targets for synchronization, depending on the content targets you wish to work with.
- Consider the following scenario: I wish to synchronize ROMs, media, and gamelist for the NES console on my Steam Deck LCD device. Synchronization will occur over SFTP.
    - This implies that we will be working with all content targets: `roms`, `media`, and `es-de-gamelists`.
- Similar to what we consider our "database"...
    - For the `roms` content target, we have a *ROM database catalog* at `/media/user/external-hdd/games/Emulation/roms/nes`.
    - For the `media` content target, we have a *media database catalog* at `/media/user/external-hdd/games/Emulation/tools/downloaded_media/nes` with subfolders that have content for each media type.
    - For the `es-de-gamelists` content target, we have an *XML gamelist database* at `/media/user/external-hdd/games/ES-DE/gamelists/nes/gamelist.xml`.
- ...The Steam Deck LCD device should also have valid paths for each content target.
    - For the `roms` content target, let the path be located at `/home/deck/Emulation/roms/nes`.
    - For the `media` content target, let the path be located at `/home/deck/Emulation/tools/downloaded_media/nes` with subfolders for media types you wish to synchronize files on.
    - For the `es-de-gamelists` content target, let the path be located at `/home/deck/ES-DE/gamelists/nes/gamelist.xml`.

> Given this sample context, let's now review what this `list` mode executes for each content target.

#### List Mode for the `roms` content target

- What the program will simply do is execute an `ls` command against the device's ROM dirpath (for our example, it would be `/home/deck/Emulation/roms/nes`).
- A file in the computer where this script is executed (more about this in the next chapter) will be created named `nes.list.txt` with the results provided by the `ls` command.
- This `nes.list.txt` file will simply have the *current list of ROM filenames (with extension)* that exist on that console's directory.

> Evidently, this information represents all of the current games the device has for the `nes` console, and will be used for the next stage of the synchronization procedure.
>
> Of course, this is not limited to one console: you are able to list device ROM directory path contents for a set of consoles (more on how to configure this in a future section).

#### List Mode for the `media` content target

- What the program does is execute one or more `ls` commands against the device's media dirpath (for our example, it would be `/home/deck/Emulation/tools/downloaded_media/nes`), depending on the set of media types you wish to list.
- Let's go back to our `nes` example, where we are interested in synchronizing three media types: `miximages`, `marquees`, and `manuals`.
- In this case, `list` mode for the `media` content target will result in running the `ls` command **three separate times**:

1. One against `/home/deck/Emulation/tools/downloaded_media/nes/miximages`.
2. One against `/home/deck/Emulation/tools/downloaded_media/nes/marquees`.
3. One against `/home/deck/Emulation/tools/downloaded_media/nes/manuals`.

- Each result will be placed in a separate `nes.list.txt` file.
- For `miximages`, it would be in a `miximages/nes.list.txt` subpath (again, where output files will be actually placed is going to be explained in the next section).
- For `marquees`, it would store results in a `marquees/nes.list.txt` subpath.
- Finally, `manuals` results would go into a `manuals/nes.list.txt` subpath.

> Again, these files are essential before going into the next part of the synchronization procedure.

#### List Mode for the `es-de-gamelists` content target

- What the program does is simply *copy over the device's XML gamelist file* (for our example, it would be `/home/deck/ES-DE/gamelists/nes/gamelist.xml`) over to a location where the program can use it for the next stage. 
- Following our `nes` example, the device's gamelist file would be copied over into an `nes.list.xml` file, which will be used for the next stage of the synchronization process.

### Diff Mode

> `diff` is the mode you should run the program on *after* running the `list` mode to completion. 

- What this mode does is the following:

1. *Populate* the `Device` instance that represents your physical device with the ROM filenames found in the *ROM database catalog* for all consoles you enlisted for this mode.
2. *Filter* the ROM filenames to produce a curated list of ROM filenames. One curated list per console.
3. *Compare* the curated list **against the contents of all `.list.txt` files produced back in the `list` stage**. This comparison outputs *what must be added, and what must be deleted* in order to comply with what the curated list mandates.
4. *Write* what's called a series of "diff files" (denoted by the `.diff.txt` suffix). Each diff file is composed of a set of "diff lines" that contain information on what files/directories should be added to the device, or what files/directories should be removed from the device.

> Let's now see what the `diff` mode executed in particular against each content target type.

#### Diff Mode for the `roms` content target

> Only one `.diff.txt` file per console is produced for this content target type. These files will contain information on what ROM files should be added into the device, and what ROM files should be removed from the device.

- After filtering, the program ends up with a curated list of *ROM filenames*.
    - By filename, we refer to the full file name, which includes the basename and the extension (e.g. `Metroid (USA).nes`).
- Meanwhile, the `.list.txt` files we produced back in the `list` stage **also contain a list of ROM filenames**.

> This implies that *comparison is actually pretty simple*:

1. ROM filenames that **exclusively exist** in the curated list (and NOT in the associated `.list.txt` file) are games that *must be added into the device*.
2. ROM filenames that **exclusively exist** in the `.list.txt` file (and NOT in the curated list) are games that *must be deleted into the device*.

- ROM files to add will be represented in the output `.diff.txt` file as a "diff line" composed of three parts separated by a pipe `|` symbol:
    - (1) An action name called `add-rom`.
    - (2) The ROM filesystem type (`file` if it's a regular ROM file, or `dir` if it's a special ROM directory).
    - (3) The ROM filename to add (e.g `Metroid (USA).nes`).

> Example: If filters decide that `Metroid (USA).nes` should be added into the Steam Deck LCD, the output `nes.diff.txt` file (for the `roms` content target) will have a diff line that goes as follows:

```
add-rom|file|Metroid (USA).nes
```

- ROM files to delete are represented almost exactly the same as the ones to add.
- The only difference is the action name, called `delete-rom`.

```
delete-rom|file|Metroid (USA).nes
```

#### Diff Mode for the `media` content target

> One or more `.diff.txt` files are produced per console, depending on the set of media types you decide to synchronize for it. These files will contain information on what *media files should be added* into the device, and what *media files should be deleted* from the device.  

- As mentioned in the previous section, the filter's output produces a curated list of ROM filenames.
    - For console `nes`, ROM filenames are mostly made up of the ROM basename, and a `.nes` extension (e.g. `Metroid (USA).nes`).
    - For console `gamegear`, ROM filename are mostly made up of the ROM basename, and a `.gg` extension (e.g `Batman Forever (World).gg`).
- This is important to know because our `media`-related `.list.txt` files contain a list of *media filenames*.
    - Back when we explained what the `media` content target type is, we mentioned that media filenames are composed of two parts: (1) The *ROM basename*, and (2) an extension that is specific to what was downloaded from the scraper (e.g. `.jpg` for the `covers` media type, `.png` for the `marquees` media type, `.pdf` for the `manuals` media type). 

> All of this means that, contrary to how simple `diff` works for the `roms` content target type, `diff` mode for the `media` content target type will be slightly more complex.

- For `roms`, things are simple, compare ROM filenames from the curated list against the ROM filenames from the corresponding `.list.txt` file.
- However, for `media`, what the programs ends up doing is **comparing ROM basenames from the curated list against the ROM basenames from the corresponding `.list.txt` file**.
    - For example, when producing the `.diff.txt` file for the `marquees` media type on the `nes` console, `Metroid (USA).nes` from the curated list will be mapped to just `Metroid (USA)`, while, in a similar fashion, `Metroid (USA).png` from the associated `.list.txt` file will also het mapped to just `Metroid (USA)`.

> In summary: `diff` for the `media` content target type is executed using the **ROM basenames** instead of the ROM filenames.

- Therefore, we end up with a set of *ROM basenames* to add media to the device, and a set of *ROM basenames* to delete media from the device.
    - ROM basenames to add are those that exist in the curated list, but NOT in the associated `.diff.txt` file.
    - ROM basenames to delete are those that exist in the associated `.diff.txt` file, but NOT in the curated list.
- But the ROM basenames are not enough: we need the *full media filename* in order to know exactly what media should be added/deleted. 

> To resolve this issue, the program performs a lookup against the right media subfolder to see which media files that start with the ROM basename exist.

- For example, imagine it is determined that ROM `Metroid (USA).nes` is a game that must be added into the device.
- In addition, for the `nes` console, you configured that you desire to synchronize the `marquees` media type.
- A `marquees` image for `Metroid (USA).nes` exists in your media database catalogue at `/media/user/external-hdd/games/Emulation/tools/downloaded_media/nes/marquees/Metroid (USA).png`.
- The actual diff procedure for the `marquees` media type of the `nes` console will result in having `Metroid (USA)` as a ROM basename we want to add media for.
- Therefore, the program will check in `/media/user/external-hdd/games/Emulation/tools/downloaded_media/nes/marquees` for *all media files* that begin with `Metroid (USA)`.
- Of course, it will find the `Metroid (USA).png` file, which is what will be actually used to write the output `.diff.txt` file.

> Similar to how `diff` works for `roms`, output `.diff.txt` files produced for the `media` content target type will also be composed of "diff lines", each one indicating what media should be added/removed on the device.

- Media filenames to add will have diff lines composed of three segments, each one divided by the pipe `|` symbol.
    - (1) The action name, which is `add-media`.
    - (2) The media filesystem type (`file` for media files, associated to ROM files, and `dir` for media directories, associated to ROM directories).
    - (3) The media filename itself (e.g. `Metroid (USA).png`).

```
add-media|file|Metroid (USA).png
```

- Media filenames to delete follow the same structure as the ones to add.
- Only difference is the action name, which is `delete-media`.

```
delete-media|file|Metroid (USA).png
```

#### Diff Mode for the `es-de-gamelists` content target

- Similar to `roms`, only one `.diff.xml` file is generated per console.

> Back when we explained what the `es-de-gamelists` content target was about, we mentioned one fact: XML gamelist files are not that big in size, even when you download metadata for thousands and thousands of games.

- This fact is important, because `diff` mode for `es-de-gamelists` is actually really straight-forward: it just **copies over XML game metadata from the XML gamelist database file into the XML gamelist file we got back in `list` mode**.
- We basically end up with *almost* a clone of the XML gamelist database file.

> We say *almost* because there is actually game XML metadata fields that are specific to the device: play time (field `playtime`), play count (field `playcount`), and last time played (field `lastplayed`).

- Making an exact clone of the XML gamelist database file to replace the device's XML gamelist file would imply **losing those device-specific XML field values**.
- Therefore, what the `diff` mode does for `es-de-gamelists` content target type is to produce a `.diff.xml` file that adds whatever game XML nodes that exist in the XML gamelist database file and that do NOT exist in the device's XML gamelist file.

> For example, if there were no game XML metadata about `Metroid (USA).nes` in the device's `nes.list.xml` file, running the program in `diff` mode will produce a `nes.diff.xml` file that preserves the original data found in `nes.list.xml`, but with the inclusion of game XML metadata about `Metroid (USA).nes` found in the XML gamelist database file (in our example, it would be at `/media/user/external-hdd/games/ES-DE/gamelists/nes/gamelist.xml`).

### Sync Mode

> `sync` is the mode you should run the program on *after* running the `diff` mode to completion. This is also the last mode you will run to complete the synchronization procedure.

- `list` mode produces `.list.txt` and `.list.xml` files.
- `diff` mode produces `.diff.txt` and `.diff.xml` files.
- However, `sync` mode **produces NO files**.

> This mode basically reads `.diff.txt` files and processes each "diff line" as a "synchronization operation".
>
> For example, diff lines that have the `add-rom` action will be interpreted as "copy over this ROM file/dir from the ROM database catalog into the device's ROM directory path" by the program. Similar interpretations will occur for the `delete-rom`, `add-media`, and `delete-media` actions.

- As you would expect: each one of these operations *can fail* for many possible reasons: (1) maybe the file to add into the device does not exist, or (2) maybe the file to delete from the device is locked by an external process, or (3) if using SFTP for file transfer, the device disconnects for some unknown reason.
- If a synchronization operation fails, don't worry: the associated "diff line" will be marked as "failed" and placed into a special `.failed.txt` file.

> Draft: the idea of `.failed.txt` files is two-fold: (1) to preserve "diff lines" that still need to be processed in order to complete synchronization, and (2) to prohibit future synchronizations; when you run the program in `sync` mode, it first checks that **NO `.failed.txt` files exist**. If there is a single `.failed.txt` file in existence, the program will simply stop and return an error.

#### Sync Mode for the `roms` content target

#### Sync Mode for the `media` content target

#### Sync Mode for the `es-de-gamelists` content target

#### What Happens if any of the Synchronization Operations Fail?

---

## The Data Directory Path: The Location Where the Program's Input/Output Lives

### Input Sources: the `.env` File and the `environment.json` file

### Explaining each Field in the `environment.json` file

### Output Files: the `devices/` subfolder

---

## So What do I Need to Run this Program?

---
