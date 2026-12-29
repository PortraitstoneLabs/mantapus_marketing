using System.Collections.Generic;
using UnityEngine;

public class Puzzle : MonoBehaviour
{
    // # wall, M Mantapus, S shadow, O present moment
    static readonly string[][] Levels = {
        new[]{"#..S...","##.....","......O","..M.##.",".#.....",".......","#.#..#."},
        new[]{"#....S.",".....#.","###..#O",".....#.",".S.....",".M#....","#......"},
        new[]{"...O#..",".#.##..","S...M#.",".#S....","#..#...",".......",".#....."},
        new[]{"S..#...",".#.#..#",".#...SO","...#...","...S..M","..##...","......#"},
        new[]{".O###..","...#..#",".......","#.MS...","S....#.","....#..","...S#.."},
        new[]{"..S###.","....#..","#....S.","..#S..#","..#....",".....M.","..OS..#"}
    };
    static readonly string[] Names = { "No Sway", "Sway", "Collapse the Orbit", "Let Go", "Shadows", "Ascension" };

    int level, moves;
    Vector2Int player, goal;
    readonly HashSet<Vector2Int> shadows = new HashSet<Vector2Int>();
    bool won;

    [RuntimeInitializeOnLoadMethod]
    static void Boot() => new GameObject("Puzzle").AddComponent<Puzzle>();

    void Start() => Load(0);

    void Load(int n)
    {
        level = n; moves = 0; won = false; shadows.Clear();
        for (int y = 0; y < 7; y++)
            for (int x = 0; x < 7; x++)
            {
                char c = Levels[n][y][x];
                var p = new Vector2Int(x, y);
                if (c == 'M') player = p;
                if (c == 'O') goal = p;
                if (c == 'S') shadows.Add(p);
            }
    }

    bool Open(Vector2Int p) =>
        p.x >= 0 && p.x < 7 && p.y >= 0 && p.y < 7 && Levels[level][p.y][p.x] != '#';

    // You sway until a wall stops you.
    void Move(Vector2Int d)
    {
        if (won) return;
        var from = player;
        while (Open(player + d))
        {
            player += d;
            shadows.Remove(player);
            if (player == goal && shadows.Count == 0) { won = true; break; }
        }
        if (player != from) moves++;
    }

    void OnGUI()
    {
        var e = Event.current;
        if (e.type == EventType.KeyDown)
        {
            if (e.keyCode == KeyCode.LeftArrow) Move(Vector2Int.left);
            if (e.keyCode == KeyCode.RightArrow) Move(Vector2Int.right);
            if (e.keyCode == KeyCode.UpArrow) Move(new Vector2Int(0, -1));
            if (e.keyCode == KeyCode.DownArrow) Move(new Vector2Int(0, 1));
            if (e.keyCode == KeyCode.R) Load(level);
        }

        float s = Mathf.Min(Screen.width / 480f, Screen.height / 720f);
        GUI.matrix = Matrix4x4.TRS(new Vector3((Screen.width - 480 * s) / 2, 0), Quaternion.identity, new Vector3(s, s, 1));
        var text = new GUIStyle(GUI.skin.label) { alignment = TextAnchor.MiddleCenter, fontSize = 22, wordWrap = true };
        var button = new GUIStyle(GUI.skin.button) { fontSize = 22 };

        GUI.Label(new Rect(0, 5, 480, 35), $"{level + 1}. {Names[level]}   Moves: {moves}", text);
        GUI.Label(new Rect(10, 40, 460, 60), "Collect every shadow (S), then return to the Present Moment (O).", text);

        for (int y = 0; y < 7; y++)
            for (int x = 0; x < 7; x++)
            {
                var p = new Vector2Int(x, y);
                var r = new Rect(30 + x * 60, 105 + y * 60, 57, 57);
                string mark = "";
                Color c = new Color(.92f, .93f, .96f);
                if (!Open(p)) c = new Color(.11f, .23f, .55f);
                if (p == goal) { c = Color.black; mark = "O"; }
                if (shadows.Contains(p)) { c = Color.gray; mark = "S"; }
                if (p == player) { c = new Color(.25f, .54f, .14f); mark = "M"; }
                GUI.color = c;
                GUI.DrawTexture(r, Texture2D.whiteTexture);
                GUI.color = Color.white;
                GUI.Label(r, mark, text);
            }

        if (GUI.Button(new Rect(205, 535, 70, 50), "Up", button)) Move(new Vector2Int(0, -1));
        if (GUI.Button(new Rect(130, 590, 70, 50), "Left", button)) Move(Vector2Int.left);
        if (GUI.Button(new Rect(205, 590, 70, 50), "Down", button)) Move(new Vector2Int(0, 1));
        if (GUI.Button(new Rect(280, 590, 70, 50), "Right", button)) Move(Vector2Int.right);
        if (GUI.Button(new Rect(30, 590, 90, 50), "Reset", button)) Load(level);

        if (won)
        {
            bool last = level == Levels.Length - 1;
            if (GUI.Button(new Rect(90, 655, 300, 55), last ? "Ascended! Play again" : "Present. Next level", button))
                Load(last ? 0 : level + 1);
        }
    }
}
