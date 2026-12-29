using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;

public static class BuildWeb
{
    [MenuItem("MantaPus/Build for website")]
    static void Build()
    {
        const string scene = "Assets/Main.unity";
        var s = EditorSceneManager.NewScene(NewSceneSetup.DefaultGameObjects);
        EditorSceneManager.SaveScene(s, scene);
        PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Disabled;
        var output = Path.GetFullPath(Path.Combine(Application.dataPath, "../../../public/unity"));
        var report = BuildPipeline.BuildPlayer(new[] { scene }, output, BuildTarget.WebGL, BuildOptions.None);
        Debug.Log($"Build {report.summary.result}: {output}");
    }
}
